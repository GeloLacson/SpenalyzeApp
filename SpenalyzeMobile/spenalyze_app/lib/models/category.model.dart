class CategoryModel {
  final int? intCategoryId;
  final String strCategoryName;
  final String strIcon;
  final String strColor;

  const CategoryModel({
    this.intCategoryId,
    required this.strCategoryName,
    required this.strIcon,
    required this.strColor,
  });

  factory CategoryModel.fromJson(dynamic json) {
    return CategoryModel(
      intCategoryId: json['intCategoryId'],
      strCategoryName: json['strCategoryName'] ?? '',
      strIcon: json['strIcon'] ?? '',
      strColor: json['strColor'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'intCategoryId': intCategoryId,
      'strCategoryName': strCategoryName,
      'strIcon': strIcon,
      'strColor': strColor,
    };
  }

  CategoryModel copyWith({
    int? intCategoryId,
    String? strCategoryName,
    String? strIcon,
    String? strColor,
  }) {
    return CategoryModel(
      intCategoryId: intCategoryId ?? this.intCategoryId,
      strCategoryName: strCategoryName ?? this.strCategoryName,
      strIcon: strIcon ?? this.strIcon,
      strColor: strColor ?? this.strColor,
    );
  }
}