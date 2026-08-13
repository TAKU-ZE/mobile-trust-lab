package com.takuze.mobiletrustlab;

import android.app.Activity;
import android.os.Bundle;
import android.widget.TextView;

public final class AdminActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        LabStateStore store = new LabStateStore(this);
        TextView view = new TextView(this);
        int padding = (int) (24 * getResources().getDisplayMetrics().density);
        view.setPadding(padding, padding, padding, padding);
        view.setTextSize(18);
        view.setText("Admin diagnostics\n\n" + store.snapshot());
        setContentView(view);
    }
}
