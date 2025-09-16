void main() {
  final String pokemon = "Ditto";
  final int hp = 100;
  final bool isAlive = true;
  final List<String> abilities = ['type1', 'type2'];
  final sprites = <String>['sprite1', 'sprite2'];

  dynamic errorMessage = 'Hola';
  errorMessage = true;

  print("""
    $pokemon
    $hp
    $isAlive
    $abilities
    $sprites
    $errorMessage
  """);
}
