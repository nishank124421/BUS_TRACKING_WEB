(function () {
  try {
    const currentUser = sessionStorage.getItem('currentUser');
    const path = window.location.pathname || '';
    const isLoginPage = /userlogin\.html$/i.test(path);

    if (isLoginPage) {
      if (currentUser) {
        window.location.replace('newdashboard.html');
      }
      return;
    }

    if (!currentUser) {
      window.location.replace('userlogin.html');
    }
  } catch (e) {

  }
})();

window.logout = function () {
  try {
    sessionStorage.removeItem('currentUser');
  } catch (e) {}
  window.location.replace('userlogin.html');
};


