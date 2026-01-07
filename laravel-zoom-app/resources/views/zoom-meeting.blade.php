<!DOCTYPE html>
<head>
    <title>Zoom WebSDK CDN</title>
    <meta charset="utf-8" />
    <meta name="format-detection" content="telephone=no">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
    <meta http-equiv="origin-trial" content="">
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
        }
        #zmmtg-root {
            width: 100vw;
            height: 100vh;
        }
    </style>
</head>
<body>
    <script src="https://source.zoom.us/5.0.4/lib/vendor/react.min.js"></script>
    <script src="https://source.zoom.us/5.0.4/lib/vendor/react-dom.min.js"></script>
    <script src="https://source.zoom.us/5.0.4/lib/vendor/redux.min.js"></script>
    <script src="https://source.zoom.us/5.0.4/lib/vendor/redux-thunk.min.js"></script>
    <script src="https://source.zoom.us/5.0.4/zoom-meeting-5.0.4.min.js"></script>
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            websdkready();
        });

        function websdkready() {
            // Your Zoom API Key and Secret
            const apiKey = "YOUR_API_KEY";
            const apiSecret = "YOUR_API_SECRET";

            // The meeting number and password
            const meetingNumber = "YOUR_MEETING_NUMBER";
            const passWord = "YOUR_MEETING_PASSWORD";

            // The display name for the user
            const userName = "Your Name";

            // The user's email
            const userEmail = "your.email@example.com";

            // The role of the user (0 for attendee, 1 for host)
            const role = 0;

            // Generate the signature
            // In a real application, this should be done on the server-side
            const signature = generateSignature(apiKey, apiSecret, meetingNumber, role);

            ZoomMtg.preLoadWasm();
            ZoomMtg.prepareWebSDK();

            ZoomMtg.init({
                leaveUrl: "/",
                isSupportAV: true,
                success: function () {
                    ZoomMtg.join({
                        signature: signature,
                        apiKey: apiKey,
                        meetingNumber: meetingNumber,
                        userName: userName,
                        userEmail: userEmail,
                        passWord: passWord,
                        success: function (res) {
                            console.log("join meeting success");
                        },
                        error: function (res) {
                            console.log(res);
                        },
                    });
                },
                error: function (res) {
                    console.log(res);
                },
            });
        }

        // This is a simplified signature generation function.
        // In a real-world application, you should generate the signature
        // on your server to keep your API secret secure.
        function generateSignature(apiKey, apiSecret, meetingNumber, role) {
            // This is a placeholder. You will need to implement a proper signature generation
            // on your backend. See the Zoom documentation for details.
            // https://developers.zoom.us/docs/meeting-sdk/auth/
            return "YOUR_GENERATED_SIGNATURE";
        }
    </script>
</body>
</html>