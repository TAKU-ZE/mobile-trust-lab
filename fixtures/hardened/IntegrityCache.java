package com.takuze.mobiletrustlab.fixture.hardened;

final class IntegrityCache {
    void store(android.content.Context context, String signedRecord) {
        context.getSharedPreferences("integrity_cache", 0)
            .edit()
            .putString("signed_state", signedRecord)
            .apply();
    }
}
