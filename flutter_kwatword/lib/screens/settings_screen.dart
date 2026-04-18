import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('SETTINGS', style: TextStyle(fontFamily: 'PlusJakartaSans', fontWeight: FontWeight.w900, letterSpacing: 2)),
        centerTitle: true,
        backgroundColor: Colors.transparent,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            _section('ACCOUNT'),
            _item('Email', 'amadou.yaounde@gmail.com', Icons.alternate_email),
            _item('Password', '••••••••', Icons.lock_outline),
            const SizedBox(height: 32),
            _section('AUDIO'),
            _switch('Game Music', true, Icons.music_note),
            _switch('Sound Effects', true, Icons.volume_up),
            _switch('Haptic Feedback', true, Icons.vibration),
            const SizedBox(height: 32),
            _section('DISPLAY'),
            _switch('Dark Mode', false, Icons.dark_mode),
            _switch('High Performance', true, Icons.bolt),
            const SizedBox(height: 48),
            ElevatedButton(
              onPressed: () {},
              style: ElevatedButton.styleFrom(backgroundColor: AppColors.error, foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 56), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16))),
              child: const Text('LOGOUT', style: TextStyle(fontWeight: FontWeight.bold)),
            ),
            const SizedBox(height: 16),
            const Text('Version 1.0.4', style: TextStyle(color: Colors.black26, fontSize: 10)),
          ],
        ),
      ),
    );
  }

  Widget _section(String title) => Container(alignment: Alignment.centerLeft, margin: const EdgeInsets.only(bottom: 16), child: Text(title, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, letterSpacing: 2, color: Colors.black38)));

  Widget _item(String label, String value, IconData icon) => Container(margin: const EdgeInsets.only(bottom: 12), padding: const EdgeInsets.all(16), decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16)), child: Row(children: [Icon(icon, size: 20, color: AppColors.primary), const SizedBox(width: 16), Expanded(child: Text(label, style: const TextStyle(fontWeight: FontWeight.bold))), Text(value, style: const TextStyle(color: Colors.black45)), const Icon(Icons.chevron_right, size: 16, color: Colors.black12)]));

  Widget _switch(String label, bool val, IconData icon) => Container(margin: const EdgeInsets.only(bottom: 12), padding: const EdgeInsets.all(8), decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16)), child: SwitchListTile(value: val, onChanged: (v) {}, title: Text(label, style: const TextStyle(fontWeight: FontWeight.bold)), secondary: Icon(icon, color: AppColors.primary, size: 20), activeColor: AppColors.primary, shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16))));
}
