import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/widgets/top_bar.dart';
import 'package:kwatword/widgets/bottom_nav.dart';
import 'package:kwatword/screens/game_screen.dart';

class LobbyScreen extends StatelessWidget {
  const LobbyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: TopAppBar(coins: 1240, onSettingsPressed: () {}),
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildHeroCard(context),
            const SizedBox(height: 32),
            _buildSectionHeader('Training Zone', Icons.psychology),
            const SizedBox(height: 16),
            _buildPracticeModeCard(),
            const SizedBox(height: 32),
            _buildSectionHeader('Daily Top', Icons.emoji_events),
            const SizedBox(height: 16),
            _buildLeaderboardTeaser(),
            const SizedBox(height: 32),
            _buildDailyChallenges(),
          ],
        ),
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 0, onTap: (i) {}),
    );
  }

  Widget _buildHeroCard(BuildContext context) {
    return GestureDetector(
      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (context) => const GameScreen())),
      child: Container(
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(32),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 24,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('ACTIVE PLAYER', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.primary, letterSpacing: 1.5)),
                    Text('Amara_Kwat', style: TextStyle(fontFamily: 'PlusJakartaSans', fontSize: 28, fontWeight: FontWeight.w800)),
                  ],
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text('Level 24', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: AppColors.secondary)),
                    Container(
                      width: 80,
                      height: 4,
                      decoration: BoxDecoration(color: AppColors.surfaceLow, borderRadius: BorderRadius.circular(2)),
                      child: FractionallySizedBox(
                        alignment: Alignment.centerLeft,
                        widthFactor: 0.7,
                        child: Container(decoration: BoxDecoration(color: AppColors.secondary, borderRadius: BorderRadius.circular(2))),
                      ),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 24),
            Row(
              children: [
                Expanded(child: _buildStatMiniCard('Total Games', '482', AppColors.surfaceLow)),
                const SizedBox(width: 12),
                Expanded(child: _buildStatMiniCard('Win Ratio', '68%', AppColors.primaryContainer.withOpacity(0.3))),
              ],
            ),
            const SizedBox(height: 24),
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppColors.primary,
                borderRadius: BorderRadius.circular(24),
              ),
              child: const Row(
                children: [
                  Icon(Icons.swords, color: Colors.white, size: 32),
                  SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('1v1 Quick Battle', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                        Text('Online: 85 Players', style: TextStyle(color: Colors.white70, fontSize: 13)),
                      ],
                    ),
                  ),
                  Icon(Icons.bolt, color: AppColors.secondaryFixed, size: 32),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatMiniCard(String label, String value, Color bg) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 12),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(16)),
      child: Column(
        children: [
          Text(label.toUpperCase(), style: const TextStyle(fontSize: 8, fontWeight: FontWeight.bold, color: AppColors.onSurfaceVariant)),
          const SizedBox(height: 4),
          Text(value, style: const TextStyle(fontFamily: 'PlusJakartaSans', fontSize: 20, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title, IconData icon) {
    return Row(
      children: [
        Icon(icon, color: AppColors.primary, size: 24),
        const SizedBox(width: 8),
        Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      ],
    );
  }

  Widget _buildPracticeModeCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: AppColors.primary.withOpacity(0.1), width: 2),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: AppColors.surfaceLow, borderRadius: BorderRadius.circular(16)),
            child: const Icon(Icons.star, color: AppColors.primary),
          ),
          const SizedBox(width: 16),
          const Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Practice Mode', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                Text('Sharpen your vocabulary solo', style: TextStyle(fontSize: 13, color: AppColors.onSurfaceVariant)),
              ],
            ),
          ),
          const Icon(Icons.chevron_right, color: Colors.black26),
        ],
      ),
    );
  }

  Widget _buildLeaderboardTeaser() {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          _buildLeaderCard('Ebolowa_King', '2,840', '🇨🇲', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1ZWh9cErW-y2RWq4TVELS4K0_PhNjj8eKAJR79gsWjUdaMrmTdffWGiYulqE9XPCuB7YY_6mYuOGscDAyycMSFW1Epuwd__F5h7udRd0wp_knBXSxCZHUIbraWjiK6qQ344iWQfJRW-H845Ciwux0eV5FhwnT5JzCK01mWQPmgbLiJB5W4ypUgKt1sj8kMegJEdW9D3v7d_6JZ_zdWP-GfPJdy03p6FgJE_coPc7RsaL_l8RzkVoxnJ9-MZlADAGbQt_qAgxa5xi'),
          const SizedBox(width: 12),
          _buildLeaderCard('Lagos_Wordy', '2,610', '🇳🇬', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpVdMHLrQOEM1lofT-3Hc54NnPXg8_iuQf6VwUtfHawg2xPG5meFTOQS3qqEeacQvNR5XcQjPVnWIAA_vy2zYNglqNczierCauK82Q7r2CyeG5E6qKSDPzAXoeEGnvfP2BIB_Uf0ZWtjAiEZ2lYHttp60n61vAXXq5flA5TmYQihllFOiLuZOBJq7NzjcYy__U8fdwss0NKN9DTR8_A6PoaY0ldWjgF1mSM0ii5nGwSmdJsB5YXI02wmvVPIXSowUyf6VTwsxZVgOA'),
        ],
      ),
    );
  }

  Widget _buildLeaderCard(String name, String points, String flag, String img) {
    return Container(
      width: 240,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: AppColors.surfaceHighest.withOpacity(0.5)),
      ),
      child: Row(
        children: [
          CircleAvatar(backgroundImage: NetworkImage(img), radius: 24),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(fontWeight: FontWeight.bold), overflow: TextOverflow.ellipsis),
                Text('$points Points', style: const TextStyle(fontSize: 12, color: AppColors.onSurfaceVariant)),
              ],
            ),
          ),
          Text(flag, style: const TextStyle(fontSize: 18)),
        ],
      ),
    );
  }

  Widget _buildDailyChallenges() {
    return Row(
      children: [
        Expanded(
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(color: AppColors.tertiaryContainer.withOpacity(0.2), borderRadius: BorderRadius.circular(24)),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(Icons.calendar_month, color: AppColors.tertiary, size: 20),
                const SizedBox(height: 8),
                const Text('Daily Goal', style: TextStyle(fontWeight: FontWeight.bold)),
                const Text('Play 3 Battles', style: TextStyle(fontSize: 10, color: Colors.black54)),
                const SizedBox(height: 12),
                LinearProgressIndicator(value: 0.66, color: AppColors.tertiary, backgroundColor: Colors.black12, borderRadius: BorderRadius.circular(2)),
              ],
            ),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(color: AppColors.secondaryContainer.withOpacity(0.2), borderRadius: BorderRadius.circular(24)),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(Icons.bolt, color: AppColors.secondary, size: 20),
                SizedBox(height: 8),
                Text('Win Streak', style: TextStyle(fontWeight: FontWeight.bold)),
                Text('4 Wins in a row', style: TextStyle(fontSize: 10, color: Colors.black54)),
                SizedBox(height: 12),
                Row(
                  children: [
                    Icon(Icons.circle, color: AppColors.secondary, size: 8),
                    SizedBox(width: 4),
                    Icon(Icons.circle, color: AppColors.secondary, size: 8),
                    SizedBox(width: 4),
                    Icon(Icons.circle, color: AppColors.secondary, size: 8),
                    SizedBox(width: 4),
                    Icon(Icons.circle, color: AppColors.secondary, size: 8),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
