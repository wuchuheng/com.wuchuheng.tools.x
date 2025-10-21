import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <WebView
        style={{ flex: 1 }}
        source={{ uri: 'https://x.com' }}
        javaScriptEnabled
        domStorageEnabled
        thirdPartyCookiesEnabled
        sharedCookiesEnabled
        mixedContentMode="always"
        allowsInlineMediaPlayback
        cacheEnabled
        userAgent="Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
        onError={(err) => console.warn('WebView Error:', err.nativeEvent)}
        onHttpError={(err) => console.warn('HTTP Error:', err.nativeEvent)}
      />
    </SafeAreaView>
  );
}
