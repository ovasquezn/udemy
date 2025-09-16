void main() {
  final Map<String, dynamic> pokemon = {
    'name': 'Ditto',
    'hp': 100,
    'isAlive': true,
    'abilities': <String>['type1'],
    'sprites': <int, String>{1: 'ditto/front', 2: 'ditto/back'}
  };

  print(pokemon);

  print('Name: ${pokemon['name']}');
  print('Is Alive?: ${pokemon['isAlive']}');
  print('Back: ${pokemon['sprites'][1]}');
  print('Front: ${pokemon['sprites'][2]}');
}
