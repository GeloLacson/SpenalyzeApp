import 'package:Spenalyze/screens/category/widgets/color_dropdown.dart';
import 'package:flutter/material.dart';

import 'package:Spenalyze/constants/category_constants.dart';
import 'package:Spenalyze/helpers/icon_helper.dart';
import 'package:Spenalyze/models/category.model.dart';
import 'package:Spenalyze/services/category_service.dart';

class CategoryFormScreen extends StatefulWidget {
  final CategoryModel? category;

  const CategoryFormScreen({super.key, this.category});

  @override
  State<CategoryFormScreen> createState() => _CategoryFormScreenState();
}

class _CategoryFormScreenState extends State<CategoryFormScreen> {
  final _formKey = GlobalKey<FormState>();

  final _nameController = TextEditingController();

  final CategoryService _categoryService = CategoryService();

  bool _saving = false;

  String _selectedIcon = 'category';

  String _selectedColor = '#4CAF50';

  bool get _isEdit => widget.category != null;

  @override
  void initState() {
    super.initState();

    if (_isEdit) {
      final category = widget.category!;

      _nameController.text = category.strCategoryName;

      _selectedIcon = category.strIcon;

      _selectedColor = category.strColor;
    }
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) {
      return;
    }

    setState(() {
      _saving = true;
    });

    try {
      final category = CategoryModel(
        intCategoryId: widget.category?.intCategoryId,

        strCategoryName: _nameController.text.trim(),

        strIcon: _selectedIcon,

        strColor: _selectedColor,
      );

      if (_isEdit) {
        await _categoryService.update(category);
      } else {
        await _categoryService.create(category);
      }

      if (!mounted) return;

      Navigator.pop(context, true);
    } catch (e) {
      if (!mounted) return;

      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(e.toString())));
    }

    if (mounted) {
      setState(() {
        _saving = false;
      });
    }
  }

  Future<void> _selectIcon() async {
    final result = await showModalBottomSheet<String>(
      context: context,

      builder: (_) {
        return SafeArea(
          child: GridView.builder(
            padding: const EdgeInsets.all(16),

            itemCount: CategoryConstants.icons.length,

            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 4,

              mainAxisSpacing: 20,

              crossAxisSpacing: 20,
            ),

            itemBuilder: (_, index) {
              final item = CategoryConstants.icons[index];

              return InkWell(
                borderRadius: BorderRadius.circular(12),

                onTap: () {
                  Navigator.pop(context, item['value']);
                },

                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,

                  children: [
                    Icon(item['icon'], size: 32),

                    const SizedBox(height: 6),

                    Text(
                      item['label'],

                      textAlign: TextAlign.center,

                      style: const TextStyle(fontSize: 11),
                    ),
                  ],
                ),
              );
            },
          ),
        );
      },
    );

    if (result != null) {
      setState(() {
        _selectedIcon = result;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(_isEdit ? 'Edit Category' : 'Add Category')),

      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),

        child: Form(
          key: _formKey,

          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,

            children: [
              TextFormField(
                controller: _nameController,

                decoration: const InputDecoration(labelText: 'Category Name'),

                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Category name is required.';
                  }

                  return null;
                },
              ),

              const SizedBox(height: 16),

              ListTile(
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),

                tileColor: Theme.of(
                  context,
                ).colorScheme.surfaceContainerHighest,

                leading: Icon(IconHelper.getIcon(_selectedIcon)),

                title: const Text('Icon'),

                subtitle: Text(_selectedIcon),

                trailing: const Icon(Icons.chevron_right),

                onTap: _selectIcon,
              ),

              const SizedBox(height: 20),

              ColorDropdown(
                value: _selectedColor,
                onChanged: (color) {
                  setState(() {
                    _selectedColor = color;
                  });
                },
              ),

              const SizedBox(height: 24),

              const SizedBox(height: 24),

              FilledButton(
                onPressed: _saving ? null : _save,

                child: _saving
                    ? const SizedBox(
                        height: 20,

                        width: 20,

                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Text('Save'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  void dispose() {
    _nameController.dispose();

    super.dispose();
  }
}
