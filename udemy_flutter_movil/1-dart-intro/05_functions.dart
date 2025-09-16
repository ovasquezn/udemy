void main() {
  print(greetEveryone1());
  print(greetEveryone2());
  print(add2Numbers(3, 6));
  print(add2Numbers(3));
}

String greetEveryone1() {
  return 'Hola';
}

String greetEveryone2() => 'Hola';

int add2Numbers(int a, [int b = 0]) {
  //b = b ?? 0;
  //b??=0;
  return a + b;
}
