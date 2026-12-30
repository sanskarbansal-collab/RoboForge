const int thresholdCm = 4;
void setup() {
  pinMode(9, OUTPUT);
  pinMode(10, INPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
}
void loop() {
  digitalWrite(9, LOW);
  delayMicroseconds(2);
  digitalWrite(9, HIGH);
  delayMicroseconds(10);
  digitalWrite(9, LOW);
  unsigned long echoUs = pulseIn(10, HIGH, 25000UL);
  int speed = echoUs > 58UL * thresholdCm ? 160 : 0;
  analogWrite(5, speed);
  analogWrite(6, speed);
  delay(60);
}
