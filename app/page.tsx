
"use client";

import { useEffect, useState } from "react";

type FacebookResponse = {
  authResponse?: {
    code?: string;
  };
  status?: string;
};

type FacebookSDK = {
  init: (options: {
    appId: string;
    cookie: boolean;
    xfbml: boolean;
    version: string;
  }) => void;
  login: (
    callback: (response: FacebookResponse) => void,
    options: {
      config_id: string;
      response_type: "code";
      override_default_response_type: boolean;
      extras: {
        setup: Record<string, never>;
      };
    }
  ) => void;
};

declare global {
  interface Window {
    FB?: FacebookSDK;
  }
}

export default function Home() {
  const [sdkReady, setSdkReady] = useState(false);
  const [status, setStatus] = useState("Loading Meta SDK...");
  const [signupCode, setSignupCode] = useState("");

  useEffect(() => {
    const appId = process.env.NEXT_PUBLIC_META_APP_ID;

    if (!appId) {
      setStatus("Meta App ID is missing from .env.local");
      return;
    }

    const initializeSDK = () => {
      if (!window.FB) {
        setStatus("Meta SDK could not initialize.");
        return;
      }

      window.FB.init({
        appId,
        cookie: true,
        xfbml: true,
        version: "v27.0",
      });

      setSdkReady(true);
      setStatus("Meta SDK loaded successfully.");
    };

    if (window.FB) {
      initializeSDK();
      return;
    }

    const existingScript = document.getElementById(
      "facebook-jssdk"
    ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener("load", initializeSDK);
      existingScript.addEventListener("error", () => {
        setStatus("Could not load Meta SDK.");
      });

      return () => {
        existingScript.removeEventListener("load", initializeSDK);
      };
    }

    const script = document.createElement("script");
    script.id = "facebook-jssdk";
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";
    script.onload = initializeSDK;
    script.onerror = () => {
      setStatus("Could not load Meta SDK.");
    };

    document.body.appendChild(script);

    return () => {
      script.onload = null;
      script.onerror = null;
    };
  }, []);

  const connectWhatsApp = () => {
    const configId = process.env.NEXT_PUBLIC_META_CONFIG_ID;

    if (!window.FB || !sdkReady) {
      setStatus("Meta SDK is not ready yet. Please wait.");
      return;
    }

    if (!configId) {
      setStatus("Meta Configuration ID is missing.");
      return;
    }

    setSignupCode("");
    setStatus("Opening WhatsApp signup...");

    window.FB.login(
      (response) => {
        if (response.authResponse?.code) {
          setSignupCode(response.authResponse.code);
          setStatus(
            "Authorization code received successfully. Next, we will send it to n8n."
          );
        } else {
          setStatus(
            "Signup was cancelled or no authorization code was returned."
          );
        }
      },
      {
        config_id: configId,
        response_type: "code",
        override_default_response_type: true,
        extras: {
          setup: {},
        },
      }
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1>WhatsApp Integration</h1>

      <p>Connect your WhatsApp Business account.</p>

      <p style={{ marginTop: "20px" }}>{status}</p>

      <button
        type="button"
        onClick={connectWhatsApp}
        disabled={!sdkReady}
        style={{
          marginTop: "24px",
          padding: "14px 28px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: sdkReady ? "#1877F2" : "#999",
          color: "white",
          fontSize: "16px",
          cursor: sdkReady ? "pointer" : "not-allowed",
        }}
      >
        Connect WhatsApp
      </button>
    </main>
  );
}
