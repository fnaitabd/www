'use strict';

angular.module('ventopApp').factory('Userservice', [ '$http', function Userservice($http) {
    var user = {
        isLogged : false,
        userName : '',
        tochen : ''
    };
    return {
        getUser : function() {
            return user;
        },
        getIsLogged : function() {
            return user.isLogged;
        },
        login : function(data, credentials) {
            user.userName = data.userName;
            user.isLogged = true;
            user.credentials = credentials;
        },
        getTocken : function() {
            return user.tocken;
        },
        setTocken : function(tocken) {
            user.tocken = tocken;
        },
        logout : function() {
            user.isLogged = false;
            user.userName = '';
            user.tocken = '';
        },
        getUserName : function() {
            return user.userName;
        },
        setUserName : function(userName) {
            user.userName = userName;
        }
    }
} ]);
