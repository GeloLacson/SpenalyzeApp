import 'package:flutter/material.dart';

import 'package:Spenalyze/constants/category_constants.dart';
import 'package:Spenalyze/helpers/colors_helper.dart';

class ColorDropdown extends StatefulWidget {
  final String value;
  final ValueChanged<String> onChanged;

  const ColorDropdown({
    super.key,
    required this.value,
    required this.onChanged,
  });

  @override
  State<ColorDropdown> createState() => _ColorDropdownState();
}

class _ColorDropdownState extends State<ColorDropdown>
    with SingleTickerProviderStateMixin {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    final selectedColor = ColorHelper.fromHex(widget.value);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Color',
          style: TextStyle(
            fontWeight: FontWeight.w600,
          ),
        ),

        const SizedBox(height: 8),

        InkWell(
          borderRadius: BorderRadius.circular(12),
          onTap: () {
            setState(() {
              _expanded = !_expanded;
            });
          },
          child: Container(
            height: 48,
            decoration: BoxDecoration(
              border: Border.all(
                color: Colors.grey.shade400,
              ),
              borderRadius: BorderRadius.circular(12),
            ),
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Row(
              children: [
                Expanded(
                  child: Container(
                    height: 22,
                    decoration: BoxDecoration(
                      color: selectedColor,
                      borderRadius: BorderRadius.circular(6),
                    ),
                  ),
                ),

                const SizedBox(width: 12),

                Icon(
                  _expanded
                      ? Icons.keyboard_arrow_up
                      : Icons.keyboard_arrow_down,
                ),
              ],
            ),
          ),
        ),

        AnimatedSize(
          duration: const Duration(milliseconds: 200),
          curve: Curves.easeInOut,
          child: !_expanded
              ? const SizedBox.shrink()
              : Container(
                  margin: const EdgeInsets.only(top: 8),
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    border: Border.all(
                      color: Colors.grey.shade300,
                    ),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    children: CategoryConstants.colors.map((colorHex) {
                      final color =
                          ColorHelper.fromHex(colorHex);

                      final selected =
                          widget.value == colorHex;

                      return InkWell(
                        borderRadius:
                            BorderRadius.circular(8),
                        onTap: () {
                          widget.onChanged(colorHex);

                          setState(() {
                            _expanded = false;
                          });
                        },
                        child: Container(
                          margin:
                              const EdgeInsets.symmetric(
                            vertical: 4,
                          ),
                          height: 32,
                          decoration: BoxDecoration(
                            color: color,
                            borderRadius:
                                BorderRadius.circular(8),
                          ),
                          child: Row(
                            children: [
                              const Spacer(),

                              if (selected)
                                const Padding(
                                  padding:
                                      EdgeInsets.only(
                                    right: 12,
                                  ),
                                  child: Icon(
                                    Icons.check,
                                    color: Colors.white,
                                    size: 20,
                                  ),
                                ),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
        ),
      ],
    );
  }
}