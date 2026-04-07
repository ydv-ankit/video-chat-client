import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";

export default function VideoInterface() {
    const localVideoRef = useRef<any>(undefined);
    const remoteVideoRef = useRef<any>(undefined);
    
    const [localStream, setLocalStream] = useState<MediaStream | null>();
    const localPeerConnection = useRef<RTCPeerConnection | null>(null);
    const remotePeerConnection = useRef<RTCPeerConnection | null>(null);

    const rtcConfig = {
        iceServers: [                                                                                                                              
            { urls: "stun:stun.l.google.com:19302" },
            { urls: "stun:stun1.l.google.com:19302" }
        ]                                                                                                                                          
    }

    const constraints = {
        video: true,
        audio: false
    };

    const offerOptions = {
        iceRestart: true,
        offerToReceiveAudio: true,
        offerToReceiveVideo: true
    };

    const getLocalStream = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            setLocalStream(stream);
            localVideoRef.current.srcObject = stream;
        } catch (error) {
            console.log(error);
        }
    }

    const closeLocalStream = () => {
        localVideoRef.current.srcObject = null;
        localStream?.getTracks().forEach(track =>track.stop());
        setLocalStream(null);
    }

    const startCall = async () => {
        try {
            if (!localStream) return;

            localPeerConnection.current = new RTCPeerConnection(rtcConfig);
            // tracks to send to remote peer
            localStream?.getTracks().forEach(track => localPeerConnection.current?.addTrack(track, localStream));

            // remote peer
            remotePeerConnection.current = new RTCPeerConnection(rtcConfig);
            remotePeerConnection.current.ontrack = (event) => {
                remoteVideoRef.current.srcObject = event.streams[0]
            }

            // ice candidates
            localPeerConnection.current.onicecandidate = (event) => {
                if (event.candidate) {
                    remotePeerConnection.current?.addIceCandidate(event.candidate);
                }
            }
            remotePeerConnection.current.onicecandidate = (event) => {
                if (event.candidate) {
                    localPeerConnection.current?.addIceCandidate(event.candidate);
                }
            }

            // offer
            const offer = await localPeerConnection.current.createOffer(offerOptions);
            await localPeerConnection.current.setLocalDescription(offer);
            await remotePeerConnection.current.setRemoteDescription(offer);

            const answer = await remotePeerConnection.current.createAnswer();
            await remotePeerConnection.current.setLocalDescription(answer);
            await localPeerConnection.current.setRemoteDescription(answer);

        } catch (error) {
            console.log(error);
        }
    }

    const endCall = () => {
        try {
            if (localPeerConnection.current) {
                localPeerConnection.current?.close();
                localPeerConnection.current = null;
                remotePeerConnection.current?.close();
                remotePeerConnection.current = null;
                remoteVideoRef.current.srcObject = null;
                closeLocalStream();
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="m-4 space-y-4">
            <div className="flex gap-8">
                <video 
                    src={undefined}
                    ref={localVideoRef}
                    className="w-96 h-96 border border-blue-600"
                    controls={false}
                    autoPlay
                    playsInline
                />

                <video 
                    src={undefined} 
                    ref={remoteVideoRef}
                    className="w-96 h-96 border border-blue-600"
                    controls={false}
                    autoPlay
                    playsInline
                />
            </div>
            <div className="flex gap-4">
                <Button onClick={localStream ? closeLocalStream : getLocalStream} className="cursor-pointer">{localStream ? "Disable" : "Enable"} video</Button>
                <Button onClick={startCall} className="cursor-pointer">Start call</Button>
                <Button className="cursor-pointer" onClick={endCall}>End call</Button>
            </div>
        </div>
    )
}