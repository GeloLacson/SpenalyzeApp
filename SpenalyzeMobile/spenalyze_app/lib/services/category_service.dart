import 'package:Spenalyze/models/category.model.dart';
import 'package:Spenalyze/services/base_service.dart';

class CategoryService {
  final BaseService _baseService = BaseService();

  Future<List<CategoryModel>> getAll() async {
    try {
      final response = await _baseService.executeQuery<List<CategoryModel>>(
        method: 'get',
        endpoint: 'category',
        parser: (json) {
          return (json as List).map((e) => CategoryModel.fromJson(e)).toList();
        },
      );

      if (!response.success) {
        throw Exception(response.message);
      }

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }

  Future<CategoryModel> create(CategoryModel category) async {
    try {
      final response = await _baseService.executeQuery<CategoryModel>(
        method: 'post',
        endpoint: 'category',
        requestBody: {
          'strCategoryName': category.strCategoryName,
          'strIcon': category.strIcon,
          'strColor': category.strColor,
        },
        parser: CategoryModel.fromJson,
      );

      if (!response.success) {
        throw Exception(response.message);
      }

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }

  Future<CategoryModel> update(CategoryModel category) async {
    try {
      final response = await _baseService.executeQuery<CategoryModel>(
        method: 'put',
        endpoint: 'category/${category.intCategoryId}',
        requestBody: {
          'strCategoryName': category.strCategoryName,
          'strIcon': category.strIcon,
          'strColor': category.strColor,
        },
        parser: CategoryModel.fromJson,
      );

      if (!response.success) {
        throw Exception(response.message);
      }

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }

  Future<void> delete(int categoryId) async {
    try {
      final response = await _baseService.executeQuery<dynamic>(
        method: 'delete',
        endpoint: 'category/$categoryId',
        parser: (_) => null,
      );

      if (!response.success) {
        throw Exception(response.message);
      }
    } catch (e) {
      throw Exception(e.toString());
    }
  }
}
