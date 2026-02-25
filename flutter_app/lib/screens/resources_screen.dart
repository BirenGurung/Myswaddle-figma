import 'package:flutter/material.dart';

import '../models/app_models.dart';
import '../theme/app_theme.dart';
import '../widgets/glass_card.dart';

class ResourcesScreen extends StatelessWidget {
  const ResourcesScreen({super.key});

  static const resources = [
    ResourceItem('Week 7 Essential Reading', 'Baby development highlights', 'Guide'),
    ResourceItem('Healthy snack planning', 'Quick nutrition checklist', 'Article'),
    ResourceItem('Breathing basics', 'Stress reduction techniques', 'Audio'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
      children: [
        TextField(
          decoration: InputDecoration(
            hintText: 'Search resources...',
            prefixIcon: const Icon(Icons.search),
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
              borderSide: BorderSide.none,
            ),
          ),
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFFE8F2FF), Color(0xFFCCE0FE)],
            ),
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Row(
            children: [
              Icon(Icons.menu_book, color: AppColors.primaryMain),
              SizedBox(width: 10),
              Expanded(
                child: Text('Featured: Week 7 Essential Reading',
                    style: TextStyle(fontWeight: FontWeight.w600)),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        ...resources.map((item) => Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: GlassCard(
                child: Row(
                  children: [
                    const Icon(Icons.article_outlined,
                        color: AppColors.primaryMain),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(item.title,
                              style: const TextStyle(fontWeight: FontWeight.w600)),
                          Text(item.description),
                        ],
                      ),
                    ),
                    Chip(label: Text(item.type)),
                  ],
                ),
              ),
            )),
      ],
    );
  }
}
