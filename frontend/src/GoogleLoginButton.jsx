import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

function GoogleLoginButton() {
  return (
    <GoogleOAuthProvider clientId="874646816727-ipbgicpn9uffimb3lq22ciimpj6cgmpp.apps.googleusercontent.com">
      <GoogleLogin
        onSuccess={credentialResponse => {
          console.log(credentialResponse);
          // credentialResponse.credential — JWT токен від Google
          // можна відправити на Django сервер для перевірки
        }}
        onError={() => {
          console.log('Login Failed');
        }}
      />
    </GoogleOAuthProvider>
  );
}

export default GoogleLoginButton;