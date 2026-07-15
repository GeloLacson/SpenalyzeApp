import 'package:flutter/material.dart';
import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/services/auth_service.dart';

class AppDrawer extends StatelessWidget {
  final UserModel user;

  const AppDrawer({super.key, required this.user});

  Future<void> _logout(BuildContext context) async {
    await AuthService().logout();

    if (context.mounted) {
      Navigator.pushNamedAndRemoveUntil(context, '/', (route) => false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Drawer(
      child: SafeArea(
        child: Column(
          children: [
            UserAccountsDrawerHeader(
              currentAccountPicture: CircleAvatar(
                child: Text(user.strFirstname.substring(0, 1).toUpperCase()),
              ),
              accountName: Text('${user.strFirstname} ${user.strLastname}'),
              accountEmail: Text(user.strEmail),
            ),

            ListTile(
              leading: const Icon(Icons.dashboard_outlined),
              title: const Text('Dashboard'),
              onTap: () {
                Navigator.pop(context);

                if (ModalRoute.of(context)?.settings.name != '/dashboard') {
                  Navigator.pushReplacementNamed(
                    context,
                    '/dashboard',
                    arguments: user,
                  );
                }
              },
            ),

            ListTile(
              leading: const Icon(Icons.settings_outlined),
              title: const Text('Settings'),
              onTap: () {
                Navigator.pop(context);

                if (ModalRoute.of(context)?.settings.name != '/settings') {
                  Navigator.pushReplacementNamed(context, '/settings');
                }
              },
            ),

            ListTile(
              leading: const Icon(Icons.category_outlined),
              title: const Text('Categories'),
              onTap: () {
                Navigator.pop(context);

                Navigator.pushReplacementNamed(
                  context,
                  '/categories',
                  arguments: user,
                );
              },
            ),

            const Divider(),

            SwitchListTile(
              secondary: const Icon(Icons.dark_mode_outlined),
              title: const Text('Dark Mode'),
              subtitle: const Text('Coming Soon'),
              value: false,
              onChanged: (_) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Dark Mode is coming soon.')),
                );
              },
            ),

            const Spacer(),

            const Divider(height: 1),

            ListTile(
              leading: const Icon(Icons.logout, color: Colors.red),
              title: const Text('Logout', style: TextStyle(color: Colors.red)),
              onTap: () => _logout(context),
            ),
          ],
        ),
      ),
    );
  }
}
