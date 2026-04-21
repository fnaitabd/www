
var app = angular.module('App', [
  'pascalprecht.translate'
])
  .config(function ($routeProvider,$translateProvider) {

    $translateProvider.translations('en', {
        EMAIL: 'Email',
        PASSWORD: 'Password',
        REPEAT_PASSWORD:'Repeat password',
        LOGIN:'Login',
        CLOSE:'Close',
        CREATE_ACCOUNT:'Create a new account'
      })
      .translations('fr', {
        EMAIL: 'Email',
        PASSWORD: 'Mot de pass',
        REPEAT_PASSWORD:'Répéter le mot de pass',
        LOGIN:'S\'identifier',
        CLOSE:'Fermer',
        CREATE_ACCOUNT:'Créer un nouveau compte'
      })
      .translations('cn', {
        EMAIL: '电子邮箱',
        PASSWORD: '密码',
        REPEAT_PASSWORD:'重复输入密码',
        LOGIN:'登录',
        CLOSE:'关闭',
        CREATE_ACCOUNT:'新建账户'
      });
      var currentLanguage =  sessionStorage.currentLanguage;
      if(currentLanguage==null){
        currentLanguage='cn';
      }
      $translateProvider.preferredLanguage(currentLanguage);
  });
app.controller('langueSwitch', function ($scope, $translate) {
  $scope.setLanguage = function (key) {
    $translate.use(key);
     sessionStorage.currentLanguage = key;
  };
});
