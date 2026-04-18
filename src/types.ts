export type Screen = 
  | 'splash' 
  | 'login' 
  | 'lobby' 
  | 'game' 
  | 'results' 
  | 'profile' 
  | 'leaderboard' 
  | 'settings' 
  | 'shop';

export interface PlayerStats {
  level: number;
  totalGames: number;
  winRatio: number;
  longestWord: string;
  kwatCoins: number;
  hearts: number;
  streak: number;
  rank: number;
}
