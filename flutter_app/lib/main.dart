import 'package:flutter/material.dart';

import 'theme/app_theme.dart';
import 'widgets/bottom_nav_shell.dart';

void main() {
  runApp(const MySwaddleFlutterApp());
}

class MySwaddleFlutterApp extends StatelessWidget {
  const MySwaddleFlutterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'MySwaddle Flutter',
      theme: AppTheme.build(),
      home: const BottomNavShell(),
      debugShowCheckedModeBanner: false,
    );
  }
}
