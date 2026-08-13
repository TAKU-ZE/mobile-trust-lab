# Runtime observation

These scripts are scoped to the purpose-built Mobile Trust Lab packages and stop when attached to an unrelated application.

```bash
frida -U -f com.takuze.mobiletrustlab.vulnerable -l frida/trace_lab_state_store.js
frida -U -f com.takuze.mobiletrustlab.vulnerable -l frida/trace_shared_preferences.js
```

`trace_lab_state_store.js` records state transitions before and after a reward claim. `trace_shared_preferences.js` records the sensitive preference writes used by the vulnerable variant. The scripts observe behavior and do not alter return values or persisted state.
