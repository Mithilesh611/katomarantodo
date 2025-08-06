import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import * as SecureStore from 'expo-secure-store';

WebBrowser.maybeCompleteAuthSession();

const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID'; // Replace with your Google Client ID
const GOOGLE_REDIRECT_URI = AuthSession.makeRedirectUri({
  scheme: 'todoapp',
});

const discovery = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};

export const authService = {
  // Google Sign In
  signInWithGoogle: async () => {
    try {
      // Development mode - bypass Google auth for testing
      const mockUser = {
        id: 'dev-user-123',
        name: 'Test User',
        email: 'test@example.com',
        picture: 'https://via.placeholder.com/150',
        accessToken: 'mock-token',
      };

      // Store user data securely
      await SecureStore.setItemAsync('user', JSON.stringify(mockUser));
      console.log('User stored successfully:', mockUser);
      return { success: true, user: mockUser };

      // Uncomment the code below when you have a real Google Client ID
      /*
      const request = new AuthSession.AuthRequest({
        clientId: GOOGLE_CLIENT_ID,
        scopes: ['openid', 'profile', 'email'],
        additionalParameters: {},
        extraParams: {
          access_type: 'offline',
        },
        responseType: AuthSession.ResponseType.Code,
        redirectUri: GOOGLE_REDIRECT_URI,
        discovery,
      });

      const result = await request.promptAsync(discovery);

      if (result.type === 'success') {
        const tokenResponse = await request.exchangeCodeAsync(
          {
            code: result.params.code,
            redirectUri: GOOGLE_REDIRECT_URI,
          },
          discovery
        );

        // Get user info
        const userInfoResponse = await fetch(
          `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.accessToken}`
        );
        const userInfo = await userInfoResponse.json();

        const user = {
          id: userInfo.id,
          name: userInfo.name,
          email: userInfo.email,
          picture: userInfo.picture,
          accessToken: tokenResponse.accessToken,
        };

        // Store user data securely
        await SecureStore.setItemAsync('user', JSON.stringify(user));
        return { success: true, user };
      }

      return { success: false, error: 'Authentication cancelled' };
      */
    } catch (error) {
      console.error('Google Sign In Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Sign Out
  signOut: async () => {
    try {
      await SecureStore.deleteItemAsync('user');
      console.log('User signed out successfully');
      return { success: true };
    } catch (error) {
      console.error('Sign Out Error:', error);
      return { success: false, error: error.message };
    }
  },

  // Get stored user
  getStoredUser: async () => {
    try {
      const userData = await SecureStore.getItemAsync('user');
      console.log('Retrieved stored user:', userData);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Get Stored User Error:', error);
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated: async () => {
    const user = await authService.getStoredUser();
    return !!user;
  },
}; 