import 'package:flutter/material.dart';

import 'package:Spenalyze/constants/category_constants.dart';

class IconHelper {
  static IconData getIcon(String iconName) {
    final icon = CategoryConstants.icons.firstWhere(
      (e) => e['value'] == iconName,
      orElse: () => {
        'icon': Icons.category,
      },
    );

    return icon['icon'] as IconData;
  }
}