import 'package:flutter/material.dart';

import '../models/app_models.dart';
import '../theme/app_theme.dart';
import '../widgets/glass_card.dart';

class RewardsScreen extends StatelessWidget {
  const RewardsScreen({super.key});

  static const rewards = [
    RewardItem('Maternity yoga class', 'One virtual class pass', 500),
    RewardItem('Nutrition consult', '20-minute 1:1 support call', 700),
    RewardItem('Baby essentials voucher', 'Store credit for supplies', 1200),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
      children: [
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [AppColors.primaryMain, AppColors.accentMagenta],
            ),
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('My Balance', style: TextStyle(color: Colors.white70)),
              SizedBox(height: 6),
              Text('1,240 points',
                  style: TextStyle(
                      color: Colors.white,
                      fontWeight: FontWeight.w700,
                      fontSize: 30)),
            ],
          ),
        ),
        const SizedBox(height: 16),
        ...rewards.map((reward) => Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: GlassCard(
                child: Row(
                  children: [
                    const Icon(Icons.card_giftcard, color: AppColors.primaryMain),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(reward.title,
                              style: const TextStyle(fontWeight: FontWeight.w600)),
                          Text(reward.description,
                              style: const TextStyle(color: AppColors.neutralGray500)),
                        ],
                      ),
                    ),
                    FilledButton(
                      onPressed: () {},
                      child: Text('${reward.cost}'),
                    ),
                  ],
                ),
              ),
            )),
      ],
    );
  }
}
