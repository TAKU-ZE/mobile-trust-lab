'use strict';

Java.perform(function () {
  const ActivityThread = Java.use('android.app.ActivityThread');
  const application = ActivityThread.currentApplication();
  const packageName = application.getApplicationContext().getPackageName().toString();
  if (packageName !== 'com.takuze.mobiletrustlab.vulnerable') {
    throw new Error('This script is scoped to the vulnerable lab package: ' + packageName);
  }

  const Editor = Java.use('android.app.SharedPreferencesImpl$EditorImpl');

  const putInt = Editor.putInt.overload('java.lang.String', 'int');
  putInt.implementation = function (key, value) {
    send({ event: 'preference-write', type: 'int', key: key.toString(), value: value });
    return putInt.call(this, key, value);
  };

  const putBoolean = Editor.putBoolean.overload('java.lang.String', 'boolean');
  putBoolean.implementation = function (key, value) {
    send({ event: 'preference-write', type: 'boolean', key: key.toString(), value: value });
    return putBoolean.call(this, key, value);
  };

  send({ event: 'ready', package: packageName });
});
