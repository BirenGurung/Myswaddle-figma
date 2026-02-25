class TaskItem {
  const TaskItem(this.title, this.points);

  final String title;
  final int points;
}

class RewardItem {
  const RewardItem(this.title, this.description, this.cost);

  final String title;
  final String description;
  final int cost;
}

class ResourceItem {
  const ResourceItem(this.title, this.description, this.type);

  final String title;
  final String description;
  final String type;
}
