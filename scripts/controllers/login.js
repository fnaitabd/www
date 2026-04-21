$(document).ready(function() {
    $.material.init();
});
angular.module('ventopApp')
  .controller('LoginCtrl', function ($scope, $rootScope, $location, Userservice, $http) {
 	// $scope.user = {userName: 'john@exampl.com', password: 'P@ssword0'};
  $scope.error = false;

      $scope.submit = function () {
          var login = $scope.user.userName;
          console.log("--- start authentication of " + login);
          var password = $scope.user.password;
          // $scope.defaultHeaders['Authorization'] =   "Basic "+ credentials ;
          // $http.defaults.headers.post = $scope.defaultHeaders;
          var _url = 'http://localhost:8080/rest/api/get/account.json?id='+login+'&pwd='+password;
          $http.get(_url)
          .success(function(data, status, headers, config) {
              console.log("--- success authentication");
      			  // Userservice.login(data, credentials);
      			  alert("login success");
             // Userservice.initContractLimit(function(){
                $location.path('/');
                // Userservice.initUserProfile();
           //   });
          })
          .error(function(data, status, headers, config) {
              $scope.error = true;
              if(status == 401){
                $scope.errorMessage = "Authentication failed : invalid user or password.";
              }else{
                 $scope.errorMessage = "An error occurred, please try again later.";
              }
              Userservice.logout();
          });
      }

  });