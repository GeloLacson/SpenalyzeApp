import 'package:flutter/material.dart';
import 'package:Spenalyze/models/user.model.dart';
import '../services/auth_service.dart';
import 'package:fl_chart/fl_chart.dart'; // Import for chart widget

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  Future<void> _logout(BuildContext context) async {
    final auth = AuthService();
    await auth.logout();
    // Return to login
    if (Navigator.canPop(context)) {
      Navigator.of(context).popUntil((route) => route.isFirst);
      Navigator.of(context).pushReplacementNamed('/');
    } else {
      Navigator.of(context).pushReplacementNamed('/');
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final userData = ModalRoute.of(context)!.settings.arguments as UserData;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Dashboard'),
        actions: [
          IconButton(
            onPressed: () => _logout(context),
            icon: const Icon(Icons.logout),
            tooltip: 'Logout',
          ),
        ],
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: SingleChildScrollView(
            child: Column(
              children: [
                // User greeting
                Icon(
                  Icons.account_balance_wallet_rounded,
                  size: 64,
                  color: theme.colorScheme.primary,
                ),
                const SizedBox(height: 12),
                Text(
                  'Welcome to Spenalyze! ${userData.user.strFirstname}',
                  style: theme.textTheme.headlineSmall,
                ),
                const SizedBox(height: 8),

                // Placeholder: User Balance Card
                Card(
                  margin: const EdgeInsets.only(top: 24),
                  elevation: 4,
                  child: ListTile(
                    leading: Icon(Icons.account_balance, color: theme.colorScheme.primary),
                    title: Text('Current Balance'),
                    subtitle: Text('₱ 12,345.67'),
                    trailing: Icon(Icons.arrow_forward_ios, color: theme.colorScheme.secondary),
                  ),
                ),

                const SizedBox(height: 24),

                // Placeholder: Spending Summary Pie Chart
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: theme.cardColor,
                    borderRadius: BorderRadius.circular(12),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black12,
                        blurRadius: 8,
                        offset: Offset(0, 2),
                      ),
                    ],
                  ),
                  child: AspectRatio(
                    aspectRatio: 1,
                    child: PieChart(
                      PieChartData(
                        sections: [
                          PieChartSectionData(
                            value: 40,
                            color: Colors.blue,
                            title: 'Food',
                            radius: 60,
                          ),
                          PieChartSectionData(
                            value: 30,
                            color: Colors.orange,
                            title: 'Entertainment',
                            radius: 60,
                          ),
                          PieChartSectionData(
                            value: 20,
                            color: Colors.green,
                            title: 'Transport',
                            radius: 60,
                          ),
                          PieChartSectionData(
                            value: 10,
                            color: Colors.red,
                            title: 'Other',
                            radius: 60,
                          ),
                        ],
                      ),
                    ),
                  ),
                ),

                const SizedBox(height: 24),

                // Placeholder: Recent Activity List
                Card(
                  elevation: 4,
                  child: ListTile(
                    leading: Icon(Icons.history, color: theme.colorScheme.primary),
                    title: Text('Recent Transactions'),
                    trailing: Icon(Icons.arrow_forward_ios, color: theme.colorScheme.secondary),
                  ),
                ),

                const SizedBox(height: 16),

                // Placeholder: Bar Chart of Spending Trends
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: theme.cardColor,
                    borderRadius: BorderRadius.circular(12),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black12,
                        blurRadius: 8,
                        offset: Offset(0, 2),
                      ),
                    ],
                  ),
                  child: AspectRatio(
                    aspectRatio: 2,
                    child: BarChart(
                      BarChartData(
                        barGroups: [
                          BarChartGroupData(x: 0, barRods: [
                            BarChartRodData(toY: 8, color: Colors.blue, width: 15),
                          ]),
                          BarChartGroupData(x: 1, barRods: [
                            BarChartRodData(toY: 6, color: Colors.orange, width: 15),
                          ]),
                          BarChartGroupData(x: 2, barRods: [
                            BarChartRodData(toY: 7, color: Colors.green, width: 15),
                          ]),
                          BarChartGroupData(x: 3, barRods: [
                            BarChartRodData(toY: 4, color: Colors.red, width: 15),
                          ]),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
