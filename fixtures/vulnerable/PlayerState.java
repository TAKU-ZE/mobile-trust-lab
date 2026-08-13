package com.takuze.mobiletrustlab.fixture.vulnerable;

final class PlayerState {
    void update(android.content.Context context) {
        android.content.SharedPreferences preferences = context.getSharedPreferences("player_state", 0);
        preferences.edit()
            .putInt("wallet_balance", 500)
            .putInt("player_level", 10)
            .putBoolean("premium_entitlement", true)
            .putBoolean("reward_claimed", false)
            .apply();
    }

    boolean claimReward(android.content.Context context) {
        return !context.getSharedPreferences("player_state", 0)
            .getBoolean("reward_claimed", false);
    }
}
