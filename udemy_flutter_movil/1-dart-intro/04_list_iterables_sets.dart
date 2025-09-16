void main() {
  final numbers = [1, 2, 3, 4, 5, 5, 6, 7, 8];

  print(numbers);
  print(numbers.length);
  print(numbers[0]);
  print(numbers.first);
  print(numbers.last);
  print(numbers.reversed);

  final reversedNumbers = numbers.reversed;

  print(reversedNumbers);
  print(reversedNumbers.toList());
  print(reversedNumbers.toSet());

  final numbersGreaterThan5 = numbers.where((num) {
    return num > 5;
  });

  print(numbersGreaterThan5);
}
