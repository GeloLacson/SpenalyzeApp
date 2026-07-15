import 'package:flutter/material.dart';
import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/layouts/app_drawer.dart';

class MainScaffold extends StatelessWidget {
  final String title;
  final UserModel user;
  final Widget body;
  final FloatingActionButton? floatingActionButton;

  const MainScaffold({
    super.key,
    required this.title,
    required this.user,
    required this.body,
    this.floatingActionButton,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(title),
      ),
      drawer: AppDrawer(user: user),
      body: body,
      floatingActionButton: floatingActionButton,
    );
  }
}