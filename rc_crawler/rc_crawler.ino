/*
 * ═══════════════════════════════════════════════════════════════════════════
 *  rc_crawler.ino  —  Advanced Bluetooth Command Parser for Arduino RC Crawler
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Hardware:
 *    • Arduino UNO
 *    • HC-05 Bluetooth module
 *    • L298N dual H-bridge motor driver
 *    • HC-SR04 ultrasonic distance sensor
 *
 *  ┌─── WIRING GUIDE ────────────────────────────────────────────────────┐
 *  │                                                                     │
 *  │  HC-05          →  Arduino UNO                                      │
 *  │  TX  ───────────── pin 2  (BT_RX)                                   │
 *  │  RX  ───────────── pin 4  (BT_TX)                                   │
 *  │  VCC ───────────── 5V                                               │
 *  │  GND ───────────── GND                                              │
 *  │                                                                     │
 *  │  HC-SR04        →  Arduino UNO                                      │
 *  │  TRIG ──────────── pin 3                                            │
 *  │  ECHO ──────────── pin 8  (UNO is 5V tolerant — no divider needed)  │
 *  │  VCC  ──────────── 5V                                               │
 *  │  GND  ──────────── GND                                              │
 *  │                                                                     │
 *  │  L298N          →  Arduino UNO                                      │
 *  │  ENA  ──────────── pin 5  (PWM — left motor speed)                  │
 *  │  IN1  ──────────── pin 6  (left motor direction 1)                  │
 *  │  IN2  ──────────── pin 7  (left motor direction 2)                  │
 *  │  ENB  ──────────── pin 9  (PWM — right motor speed)                 │
 *  │  IN3  ──────────── pin 10 (right motor direction 1)                 │
 *  │  IN4  ──────────── pin 11 (right motor direction 2)                 │
 *  │  12V  ──────────── Battery (+)                                      │
 *  │  GND  ──────────── Battery (–)  AND  Arduino GND  ← COMMON GROUND  │
 *  │  5V   ──────────── Arduino 5V   (only if onboard jumper is present) │
 *  └─────────────────────────────────────────────────────────────────────┘
 *
 *  COMMAND REFERENCE  (terminate each string with '\n')
 *  ┌────────────────┬──────────────────────────────────────────────────┐
 *  │  F             │  Forward  (continuous, until next command)       │
 *  │  B             │  Backward (continuous)                           │
 *  │  L             │  Turn left  (continuous)                         │
 *  │  R             │  Turn right (continuous)                         │
 *  │  S             │  Stop all motors                                 │
 *  │  FT10          │  Forward for 10 seconds, then auto-stop          │
 *  │  BT5           │  Backward for 5 seconds, then auto-stop          │
 *  │  F20           │  Forward ~20 cm, then auto-stop                  │
 *  │  B10           │  Backward ~10 cm, then auto-stop                 │
 *  │  L90           │  Pivot-turn left  ~90°, then auto-stop           │
 *  │  R45           │  Pivot-turn right ~45°, then auto-stop           │
 *  │  FT10,S,R90,F  │  Multiple commands run in order                  │
 *  └────────────────┴──────────────────────────────────────────────────┘
 *
 *  Distance and angle commands rely on CALIBRATION CONSTANTS below.
 *  Run the calibration steps once before real use.
 */

#include <SoftwareSerial.h>


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1 ─ PIN DEFINITIONS
// ═══════════════════════════════════════════════════════════════════════════

// Bluetooth HC-05 ── SoftwareSerial (pin 2 supports interrupts on UNO)
#define BT_RX_PIN    2    // Arduino RX  ←  HC-05 TX
#define BT_TX_PIN    4    // Arduino TX  →  HC-05 RX

// HC-SR04 Ultrasonic Sensor
#define TRIG_PIN     3    // Output: 10 µs trigger pulse
#define ECHO_PIN     8    // Input:  echo pulse duration

// L298N Motor Driver ── Left wheels  (Motor A)
#define ENA_PIN      5    // PWM speed  ← must be a PWM pin (3,5,6,9,10,11)
#define IN1_PIN      6    // Direction bit 1
#define IN2_PIN      7    // Direction bit 2

// L298N Motor Driver ── Right wheels (Motor B)
#define ENB_PIN      9    // PWM speed  ← must be a PWM pin
#define IN3_PIN     10    // Direction bit 1
#define IN4_PIN     11    // Direction bit 2


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2 ─ CALIBRATION CONSTANTS
//
// *** Tune these by physically measuring your crawler. ***
// ═══════════════════════════════════════════════════════════════════════════

// Motor PWM speed  0 = stopped, 255 = full.  Start at 150, raise if needed.
#define MOTOR_SPEED          150

// Milliseconds to rotate 1 degree.
// HOW TO CALIBRATE:
//   Send "R360" and time a full 360° spin with a stopwatch.
//   TURN_MS_PER_DEG = measured_ms / 360
//   Example: 3600 ms for 360°  →  set to 10
#define TURN_MS_PER_DEG       10

// Centimetres the crawler travels per second at MOTOR_SPEED.
// HOW TO CALIBRATE:
//   Send "FT3", measure the distance travelled.
//   CM_PER_SEC = distance_cm / 3
//   Example: 60 cm in 3 s  →  set to 20
#define CM_PER_SEC            20

// Emergency-stop threshold for obstacle avoidance (centimetres).
#define OBSTACLE_DIST_CM      20

// How often to poll the ultrasonic sensor while moving (milliseconds).
#define OBSTACLE_CHECK_MS     80


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3 ─ COMMAND STRUCTURE AND QUEUE
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  Each parsed command is stored as a Command struct:
 *
 *  direction  'F' 'B' 'L' 'R' 'S'
 *  mode       'C' = Continuous  (no number given)
 *             'T' = Timed       (value = seconds)
 *             'D' = Distance    (value = cm,      F / B only)
 *             'G' = deGrees     (value = degrees, L / R only)
 *  value      The numeric argument (0 if not used)
 */
struct Command {
    char direction;
    char mode;
    int  value;
};

// Circular (ring) buffer — avoids shifting elements on every dequeue.
#define MAX_QUEUE_SIZE   10
Command  cmdQueue[MAX_QUEUE_SIZE];
uint8_t  qHead  = 0;   // Next command to execute
uint8_t  qTail  = 0;   // Next free slot
uint8_t  qCount = 0;   // Commands currently waiting


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4 ─ BLUETOOTH RECEIVE BUFFER
// Characters arrive one at a time; accumulate until '\n'.
// ═══════════════════════════════════════════════════════════════════════════

#define BT_BUF_SIZE  64
char    btBuf[BT_BUF_SIZE];
uint8_t btBufLen = 0;


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5 ─ GLOBAL STATE
// ═══════════════════════════════════════════════════════════════════════════

// True while the motors are set to drive forward.
// Used by the main-loop obstacle check for continuous-forward mode.
bool isMovingForward = false;

// Timestamp of the last obstacle sensor read (for rate-limiting in loop).
unsigned long lastObstacleCheckMs = 0;

// SoftwareSerial instance for the HC-05 module
SoftwareSerial btSerial(BT_RX_PIN, BT_TX_PIN);


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 6 ─ FUNCTION PROTOTYPES
// Required so functions can call each other regardless of order in the file.
// ═══════════════════════════════════════════════════════════════════════════

void    readBluetooth();
void    parseAndEnqueue(char* input);
void    parseOneCommand(char* token);
bool    enqueue(Command c);
Command dequeue();
void    clearQueue();
void    executeCommand(Command c);
void    executeForward(Command c);
void    executeBackward(Command c);
void    executeLeft(Command c);
void    executeRight(Command c);
void    forward();
void    backward();
void    turnLeft();
void    turnRight();
void    stopMotors();
long    getDistanceCm();


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 7 ─ SETUP
// Runs once on power-on or reset.
// ═══════════════════════════════════════════════════════════════════════════

void setup() {
    // Hardware serial → open Serial Monitor at 9600 baud to see debug output
    Serial.begin(9600);
    Serial.println(F("RC Crawler booting..."));

    // Bluetooth serial — HC-05 factory default baud rate is 9600
    btSerial.begin(9600);

    // L298N motor driver pins → all outputs
    pinMode(ENA_PIN, OUTPUT);
    pinMode(IN1_PIN, OUTPUT);
    pinMode(IN2_PIN, OUTPUT);
    pinMode(ENB_PIN, OUTPUT);
    pinMode(IN3_PIN, OUTPUT);
    pinMode(IN4_PIN, OUTPUT);

    // Ultrasonic sensor
    pinMode(TRIG_PIN, OUTPUT);
    pinMode(ECHO_PIN, INPUT);

    // Safety: motors off at startup
    stopMotors();

    Serial.println(F("Ready. Send commands over Bluetooth."));
    btSerial.println(F("RC Crawler ready!"));
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 8 ─ MAIN LOOP
//
//  Three jobs every iteration:
//    1. Read Bluetooth → accumulate → parse on '\n'
//    2. Obstacle check while in continuous-forward mode
//    3. Dequeue and execute the next command
// ═══════════════════════════════════════════════════════════════════════════

void loop() {

    // ── JOB 1: Collect incoming Bluetooth characters ─────────────────────────
    readBluetooth();

    // ── JOB 2: Obstacle avoidance (continuous-forward only) ──────────────────
    //
    //  Timed / distance commands handle obstacles inside their own loops.
    //  This check only fires when the crawler is in free-running forward mode
    //  (i.e., the user sent plain "F" with no number).
    unsigned long now = millis();
    if (isMovingForward && (now - lastObstacleCheckMs) >= OBSTACLE_CHECK_MS) {
        lastObstacleCheckMs = now;
        long dist = getDistanceCm();
        if (dist > 0 && dist < OBSTACLE_DIST_CM) {
            stopMotors();
            clearQueue();
            Serial.println(F("OBSTACLE! Emergency stop."));
            btSerial.println(F("OBSTACLE!"));
        }
    }

    // ── JOB 3: Execute next command from queue ────────────────────────────────
    //
    //  Blocking commands (FT, FD, G) do not return until they finish or hit
    //  an obstacle, so the queue naturally advances one step per call.
    //  Continuous commands (F, B, L, R, S) return immediately.
    if (qCount > 0) {
        Command next = dequeue();
        executeCommand(next);
    }
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 9 ─ BLUETOOTH READING
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  readBluetooth()
 *  Drain the SoftwareSerial buffer one character at a time.
 *  Build up btBuf until '\n' arrives, then hand the complete line to the parser.
 */
void readBluetooth() {
    while (btSerial.available()) {
        char c = (char)btSerial.read();

        if (c == '\n' || c == '\r') {
            if (btBufLen > 0) {
                btBuf[btBufLen] = '\0';       // Null-terminate
                Serial.print(F("Received: "));
                Serial.println(btBuf);
                parseAndEnqueue(btBuf);       // Parse the complete line
                btBufLen = 0;                 // Reset buffer for next line
            }
        }
        else if (btBufLen < BT_BUF_SIZE - 1) {
            btBuf[btBufLen++] = c;
        }
        // Buffer full? Extra characters are silently dropped until next '\n'.
    }
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 10 ─ PARSING
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  parseAndEnqueue()
 *  Split the received string on commas and parse each piece separately.
 *
 *  "FT10,S,R90,F"
 *    → parseOneCommand("FT10")
 *    → parseOneCommand("S")
 *    → parseOneCommand("R90")
 *    → parseOneCommand("F")
 *
 *  strtok() modifies the string in-place; that is safe here because btBuf
 *  is reset (btBufLen = 0) before any new data can overwrite it.
 */
void parseAndEnqueue(char* input) {
    char* token = strtok(input, ",");      // First token
    while (token != NULL) {
        parseOneCommand(token);
        token = strtok(NULL, ",");         // Each subsequent token
    }
}

/*
 *  parseOneCommand()
 *  Parse one command token and push it onto the queue.
 *
 *  Grammar:
 *    <cmd>  ::=  <dir>
 *             |  <dir> 'T' <num>          e.g. FT10
 *             |  <dir> <num>              e.g. F20  or  R90
 *    <dir>  ::=  'F' | 'B' | 'L' | 'R' | 'S'
 *    <num>  ::=  one or more decimal digits
 *
 *  Direction letter decides how a bare number is interpreted:
 *    F or B + number → Distance mode  (cm)
 *    L or R + number → Degree  mode  (°)
 */
void parseOneCommand(char* token) {
    // Skip any leading spaces
    while (*token == ' ') token++;
    if (*token == '\0') return;           // Empty token — ignore

    Command c;
    c.direction = (char)toupper((unsigned char)*token);
    char* rest  = token + 1;              // Everything after the direction letter

    // Validate — only accept known direction letters
    if (c.direction != 'F' && c.direction != 'B' &&
        c.direction != 'L' && c.direction != 'R' &&
        c.direction != 'S') {
        Serial.print(F("Unknown command ignored: "));
        Serial.println(token);
        return;
    }

    // STOP never has a modifier
    if (c.direction == 'S') {
        c.mode  = 'C';
        c.value = 0;
        enqueue(c);
        return;
    }

    // Determine mode from what follows the direction letter
    if (*rest == '\0') {
        // Nothing after direction → continuous
        // e.g. "F"
        c.mode  = 'C';
        c.value = 0;
    }
    else if (toupper((unsigned char)*rest) == 'T') {
        // 'T' suffix → time mode
        // e.g. "FT10" → forward for 10 seconds
        c.mode  = 'T';
        c.value = atoi(rest + 1);         // Number after the 'T'
    }
    else if (isDigit(*rest)) {
        // Digit suffix → distance (F/B) or degrees (L/R)
        c.value = atoi(rest);
        if (c.direction == 'L' || c.direction == 'R') {
            c.mode = 'G';                 // Degrees
        } else {
            c.mode = 'D';                 // Centimetres
        }
    }
    else {
        // Unrecognised suffix → fall back to continuous
        c.mode  = 'C';
        c.value = 0;
    }

    // Print what we parsed so you can verify in Serial Monitor
    Serial.print(F("Parsed → dir:"));
    Serial.print(c.direction);
    Serial.print(F("  mode:"));
    Serial.print(c.mode);
    Serial.print(F("  val:"));
    Serial.println(c.value);

    enqueue(c);
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 11 ─ QUEUE OPERATIONS
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  enqueue()  — Add to the back of the queue.
 *  Returns false if the queue is already full.
 */
bool enqueue(Command c) {
    if (qCount >= MAX_QUEUE_SIZE) {
        Serial.println(F("Queue full — command dropped!"));
        return false;
    }
    cmdQueue[qTail] = c;
    qTail  = (qTail + 1) % MAX_QUEUE_SIZE;   // Wrap around
    qCount++;
    return true;
}

/*
 *  dequeue()  — Remove and return the front command.
 *  Always check qCount > 0 before calling.
 */
Command dequeue() {
    Command c = cmdQueue[qHead];
    qHead  = (qHead + 1) % MAX_QUEUE_SIZE;
    qCount--;
    return c;
}

/*
 *  clearQueue()  — Discard all pending commands.
 *  Called on obstacle detection so the crawler does not resume mid-sequence.
 */
void clearQueue() {
    qHead  = 0;
    qTail  = 0;
    qCount = 0;
    Serial.println(F("Queue cleared."));
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 12 ─ COMMAND EXECUTION
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  executeCommand()
 *  Dispatch to the correct handler based on direction.
 */
void executeCommand(Command c) {
    Serial.print(F("Executing → "));
    Serial.print(c.direction);
    Serial.print(c.mode);
    Serial.println(c.value);

    switch (c.direction) {
        case 'F': executeForward(c);  break;
        case 'B': executeBackward(c); break;
        case 'L': executeLeft(c);     break;
        case 'R': executeRight(c);    break;
        case 'S': stopMotors();       break;
    }
}

// ─────────────────────────────────────────────────────────────────────────────

/*
 *  executeForward()
 *
 *  C mode  — Start motors and return immediately.
 *            The main loop checks for obstacles continuously.
 *
 *  T mode  — Block for (value × 1000) ms, polling the sensor every
 *            OBSTACLE_CHECK_MS milliseconds. Auto-stop when time expires.
 *
 *  D mode  — Same blocking loop; duration is estimated from CM_PER_SEC.
 *            Tune CM_PER_SEC until distances are accurate.
 */
void executeForward(Command c) {

    if (c.mode == 'C') {
        forward();       // Non-blocking; obstacle handled in loop()
        return;
    }

    // Calculate how many milliseconds to run
    unsigned long durationMs;
    if (c.mode == 'T') {
        durationMs = (unsigned long)c.value * 1000UL;
    } else {
        // D mode: time = distance / speed
        durationMs = ((unsigned long)c.value * 1000UL) / (unsigned long)CM_PER_SEC;
    }

    forward();
    unsigned long startMs = millis();

    while (millis() - startMs < durationMs) {
        long dist = getDistanceCm();
        if (dist > 0 && dist < OBSTACLE_DIST_CM) {
            stopMotors();
            clearQueue();
            Serial.println(F("OBSTACLE during forward! Stopped."));
            btSerial.println(F("OBSTACLE!"));
            return;
        }
        delay(OBSTACLE_CHECK_MS);
    }

    stopMotors();   // Auto-stop when time / distance target reached
}

// ─────────────────────────────────────────────────────────────────────────────

/*
 *  executeBackward()
 *  No obstacle check — the ultrasonic sensor faces forward.
 */
void executeBackward(Command c) {

    if (c.mode == 'C') {
        backward();
        return;
    }

    unsigned long durationMs;
    if (c.mode == 'T') {
        durationMs = (unsigned long)c.value * 1000UL;
    } else {
        durationMs = ((unsigned long)c.value * 1000UL) / (unsigned long)CM_PER_SEC;
    }

    backward();
    delay(durationMs);
    stopMotors();
}

// ─────────────────────────────────────────────────────────────────────────────

/*
 *  executeLeft()
 *  C mode → continuous left spin.
 *  G mode → spin for (degrees × TURN_MS_PER_DEG) ms then stop.
 */
void executeLeft(Command c) {
    if (c.mode == 'C') {
        turnLeft();
        return;
    }
    if (c.mode == 'G') {
        unsigned long durationMs = (unsigned long)c.value
                                 * (unsigned long)TURN_MS_PER_DEG;
        turnLeft();
        delay(durationMs);
        stopMotors();
    }
}

// ─────────────────────────────────────────────────────────────────────────────

/*
 *  executeRight()  — Mirror of executeLeft().
 */
void executeRight(Command c) {
    if (c.mode == 'C') {
        turnRight();
        return;
    }
    if (c.mode == 'G') {
        unsigned long durationMs = (unsigned long)c.value
                                 * (unsigned long)TURN_MS_PER_DEG;
        turnRight();
        delay(durationMs);
        stopMotors();
    }
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 13 ─ MOTOR CONTROL PRIMITIVES
//
//  All L298N pin writes live here. Nothing else touches motor pins.
//
//  L298N truth table (one motor):
//   EN    IN_A  IN_B  →  Result
//   PWM    H     L    →  Forward
//   PWM    L     H    →  Backward
//   PWM    L     L    →  Coast (free-spin)
//    0    any   any   →  Brake (stop)
// ═══════════════════════════════════════════════════════════════════════════

void forward() {
    digitalWrite(IN1_PIN, HIGH);   // Left motor  → forward
    digitalWrite(IN2_PIN, LOW);
    analogWrite (ENA_PIN, MOTOR_SPEED);

    digitalWrite(IN3_PIN, HIGH);   // Right motor → forward
    digitalWrite(IN4_PIN, LOW);
    analogWrite (ENB_PIN, MOTOR_SPEED);

    isMovingForward = true;
}

void backward() {
    digitalWrite(IN1_PIN, LOW);    // Left motor  → backward
    digitalWrite(IN2_PIN, HIGH);
    analogWrite (ENA_PIN, MOTOR_SPEED);

    digitalWrite(IN3_PIN, LOW);    // Right motor → backward
    digitalWrite(IN4_PIN, HIGH);
    analogWrite (ENB_PIN, MOTOR_SPEED);

    isMovingForward = false;
}

/*
 *  turnLeft()
 *  Left motor runs backward, right motor runs forward → pivot turn on the spot.
 *  Turning radius = half the distance between the two tracks.
 */
void turnLeft() {
    digitalWrite(IN1_PIN, LOW);    // Left motor  → backward
    digitalWrite(IN2_PIN, HIGH);
    analogWrite (ENA_PIN, MOTOR_SPEED);

    digitalWrite(IN3_PIN, HIGH);   // Right motor → forward
    digitalWrite(IN4_PIN, LOW);
    analogWrite (ENB_PIN, MOTOR_SPEED);

    isMovingForward = false;
}

/*
 *  turnRight()
 *  Left motor forward, right motor backward → pivot turn on the spot.
 */
void turnRight() {
    digitalWrite(IN1_PIN, HIGH);   // Left motor  → forward
    digitalWrite(IN2_PIN, LOW);
    analogWrite (ENA_PIN, MOTOR_SPEED);

    digitalWrite(IN3_PIN, LOW);    // Right motor → backward
    digitalWrite(IN4_PIN, HIGH);
    analogWrite (ENB_PIN, MOTOR_SPEED);

    isMovingForward = false;
}

/*
 *  stopMotors()
 *  Set EN pins to 0 via analogWrite → applies brake (not coast).
 */
void stopMotors() {
    digitalWrite(IN1_PIN, LOW);
    digitalWrite(IN2_PIN, LOW);
    analogWrite (ENA_PIN, 0);

    digitalWrite(IN3_PIN, LOW);
    digitalWrite(IN4_PIN, LOW);
    analogWrite (ENB_PIN, 0);

    isMovingForward = false;
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 14 ─ ULTRASONIC SENSOR
// ═══════════════════════════════════════════════════════════════════════════

/*
 *  getDistanceCm()
 *  Fire an HC-SR04 measurement and return the distance in centimetres.
 *
 *  Physics:
 *    Speed of sound ≈ 343 m/s = 0.0343 cm/µs
 *    The echo is a round-trip, so halve it:
 *      distance_cm = (duration_µs × 0.0343) / 2  ≈  duration_µs / 58
 *
 *  Returns 0 if no echo arrives within 25 000 µs (≈ 430 cm) — out of range.
 */
long getDistanceCm() {
    // Pull TRIG low first to guarantee a clean rising edge
    digitalWrite(TRIG_PIN, LOW);
    delayMicroseconds(2);

    // 10 µs HIGH pulse starts the measurement burst
    digitalWrite(TRIG_PIN, HIGH);
    delayMicroseconds(10);
    digitalWrite(TRIG_PIN, LOW);

    // pulseIn() waits for ECHO to go HIGH, then times how long it stays HIGH.
    // Timeout = 25 000 µs → safely covers the OBSTACLE_DIST_CM range.
    long duration = pulseIn(ECHO_PIN, HIGH, 25000UL);

    if (duration == 0) return 0;    // No echo received
    return duration / 58L;          // µs → cm
}
