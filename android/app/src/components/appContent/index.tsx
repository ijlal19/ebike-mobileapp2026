import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
  StatusBar,
} from "react-native";
import WebView from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";
const App_Content = () => {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* <StatusBar
        barStyle="dark-content"
        backgroundColor="#ffffff"
        translucent={false}
      /> */}

      <View style={styles.container}>
        <WebView
          source={{ uri: "https://ebike.pk" }}
          onLoadStart={() => setShowLoader(true)}
          onLoadEnd={() => setShowLoader(false)}
        />

        {showLoader && (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={styles.loader}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
  },
  loader: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -25 }, { translateY: -25 }],
  },
});

export default App_Content;


// import React, { useState } from "react";
// import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
// import WebView from "react-native-webview";

// const App_Content = () => {
//     const [ShowLoader, setShowLoader] = useState(false)
//     return (
//         <View style={styles.container}>
//             <WebView
//                 source={{ uri: "https://ebike.pk" }}
//                 onLoadStart={() => setShowLoader(true)}
//                 onLoadEnd={() => setShowLoader(false)}
//                 style={styles.webView}
//             />
//             {ShowLoader && (
//                 <ActivityIndicator
//                     size="large"
//                     color="#0000ff"
//                     style={styles.loader}
//                 />
//             )}
//         </View>
//     )
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         width:"100%",
//         height:"100%",
//     },
//     loader: {
//         position: "absolute",
//         top: "50%",
//         left: "50%",
//         transform: [{ translateX: -25 }, { translateY: -25 }],
//     },
//     webView: {
//         width:"100%",
//         height:"100%",
//         resizeMode:"contain"
//     }
// });

// export default App_Content;