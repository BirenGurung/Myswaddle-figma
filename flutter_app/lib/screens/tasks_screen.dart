import 'package:flutter/material.dart';

import '../models/app_models.dart';
import '../theme/app_theme.dart';
import '../widgets/glass_card.dart';

class TasksScreen extends StatelessWidget {
  const TasksScreen({super.key});

  static const _tasks = [
    TaskItem('Schedule first trimester bloodwork', 150),
    TaskItem('Book nutrition check-in', 120),
    TaskItem('Read fetal development guide', 90),
    TaskItem('Start gentle stretching routine', 80),
  ];

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Column(
        children: [
          const SizedBox(height: 16),
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 20),
            child: GlassCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Week 7 progress',
                      style: TextStyle(fontWeight: FontWeight.w600)),
                  SizedBox(height: 8),
                  LinearProgressIndicator(value: 0.62, minHeight: 8),
                  SizedBox(height: 8),
                  Text('5 of 8 tasks completed this week'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 20),
            child: TabBar(
              indicator: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.all(Radius.circular(12)),
              ),
              indicatorSize: TabBarIndicatorSize.tab,
              labelColor: AppColors.neutralGray900,
              unselectedLabelColor: AppColors.neutralGray500,
              tabs: [Tab(text: 'This Week'), Tab(text: 'All Tasks')],
            ),
          ),
          Expanded(
            child: TabBarView(
              children: [
                _TaskList(tasks: _tasks),
                _TaskList(tasks: _tasks.reversed.toList()),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _TaskList extends StatelessWidget {
  const _TaskList({required this.tasks});

  final List<TaskItem> tasks;

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
      itemCount: tasks.length,
      itemBuilder: (context, index) {
        final task = tasks[index];
        return Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: GlassCard(
            child: Row(
              children: [
                const Icon(Icons.task_alt, color: AppColors.primaryMain),
                const SizedBox(width: 10),
                Expanded(child: Text(task.title)),
                Text('+${task.points}',
                    style: const TextStyle(
                        color: AppColors.warning, fontWeight: FontWeight.w600)),
              ],
            ),
          ),
        );
      },
    );
  }
}
