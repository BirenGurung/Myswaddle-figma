import 'package:flutter/material.dart';

import '../screens/home_screen.dart';
import '../screens/messages_screen.dart';
import '../screens/resources_screen.dart';
import '../screens/rewards_screen.dart';
import '../screens/tasks_screen.dart';
import '../theme/app_theme.dart';

class BottomNavShell extends StatefulWidget {
  const BottomNavShell({super.key});

  @override
  State<BottomNavShell> createState() => _BottomNavShellState();
}

class _BottomNavShellState extends State<BottomNavShell> {
  int index = 2;

  static const screens = [
    TasksScreen(),
    MessagesScreen(),
    HomeScreen(),
    RewardsScreen(),
    ResourcesScreen(),
  ];

  static const labels = ['Tasks', 'Messages', 'Home', 'Rewards', 'Resources'];
  static const icons = [
    Icons.check_box_outlined,
    Icons.chat_bubble_outline,
    Icons.home_outlined,
    Icons.card_giftcard_outlined,
    Icons.book_outlined,
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(labels[index]),
        centerTitle: true,
      ),
      body: Container(
        decoration: const BoxDecoration(
          gradient: RadialGradient(
            center: Alignment.topRight,
            radius: 1.8,
            colors: [Color(0x1A5B9CFF), AppColors.backgroundLight],
          ),
        ),
        child: screens[index],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: index,
        onDestinationSelected: (value) => setState(() => index = value),
        destinations: List.generate(
          labels.length,
          (i) => NavigationDestination(
            icon: Icon(icons[i]),
            selectedIcon: Icon(icons[i], color: AppColors.primaryMain),
            label: labels[i],
          ),
        ),
      ),
    );
  }
}
