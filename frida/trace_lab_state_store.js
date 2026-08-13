'use strict';

const TARGET_PACKAGES = new Set([
  'com.takuze.mobiletrustlab.vulnerable',
  'com.takuze.mobiletrustlab.hardened'
]);

Java.perform(function () {
  const ActivityThread = Java.use('android.app.ActivityThread');
  const application = ActivityThread.currentApplication();
  const packageName = application.getApplicationContext().getPackageName().toString();
  if (!TARGET_PACKAGES.has(packageName)) {
    throw new Error('Refusing to attach outside the Mobile Trust Lab packages: ' + packageName);
  }

  const Store = Java.use('com.takuze.mobiletrustlab.LabStateStore');

  const claimReward = Store.claimReward.overload();
  claimReward.implementation = function () {
    const before = this.snapshot().toString();
    const accepted = claimReward.call(this);
    const after = this.snapshot().toString();
    send({ event: 'claimReward', accepted: accepted, before: before, after: after });
    return accepted;
  };

  const reset = Store.reset.overload();
  reset.implementation = function () {
    reset.call(this);
    send({ event: 'reset', after: this.snapshot().toString() });
  };

  send({ event: 'ready', package: packageName, class: Store.$className });
});
