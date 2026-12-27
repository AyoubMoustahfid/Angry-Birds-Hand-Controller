// Use local model files, or the embedded Blob URLs in the portable build.
export class Camera {
  constructor(video, onFrame, change) {
    this.video = video;
    this.onFrame = onFrame;
    this.change = change;
    this.generation = 0;
    this.active = false;
    this.busy = false;
  }
  stop(message = '') {
    ++this.generation;
    this.active = false;
    this.busy = false;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.video.srcObject = null;
    clearTimeout(this.watchdog);
    this.change(message);
  }
  async start() {
    if (this.busy || this.active) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      this.stop('Open the game in a secure desktop window.');
      return;
    }
    this.busy = true;
    this.change('Allow camera access…');
    const id = ++this.generation;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 30 },
          facingMode: 'user',
        },
        audio: false,
      });
      if (id !== this.generation) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.stream = stream;
      stream.getVideoTracks()[0].onended = () => {
        if (id === this.generation)         this.stop('Camera disconnected. Try again.');
      };
      this.video.srcObject = stream;
      await this.video.play();
      if (id !== this.generation) return;
      this.change('Loading hand model…');
      this.watchdog = setTimeout(() => {
        if (this.busy && id === this.generation)
          this.stop('The model failed to load. Check WebGL and camera permissions.');
      }, 25000);
      if (!this.hands) {
        const hands = new window.Hands({
          locateFile: (f) => window.localAsset?.(f) ?? new URL('mediapipe/' + f, document.baseURI).href,
        });
        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.57,
          minTrackingConfidence: 0.58,
        });
        hands.onResults((r) => {
          if (this.sending !== this.generation || this.hands !== hands) return;
          if (this.busy) {
            this.busy = false;
            this.active = true;
            clearTimeout(this.watchdog);
            this.change('');
          }
          this.onFrame(
            r.multiHandLandmarks?.[0],
            this.video.videoWidth,
            this.video.videoHeight,
            performance.now(),
          );
        });
        this.hands = hands;
      }
      let last = -1;
      const pump = async () => {
        if (id !== this.generation) return;
        if (!this.sending && this.video.readyState >= 2 && last !== this.video.currentTime) {
          this.sending = id;
          last = this.video.currentTime;
          try {
            await this.hands.send({ image: this.video });
          } catch (err) {
            console.error(err);
            const old = this.hands;
            this.hands = null;
            old?.close().catch(() => {});
            if (id === this.generation)
              this.stop('Hand tracking failed. Check WebGL and try again.');
            return;
          } finally {
            this.sending = null;
          }
        }
        if (id !== this.generation) return;
        if (this.video.requestVideoFrameCallback) this.video.requestVideoFrameCallback(pump);
        else requestAnimationFrame(pump);
      };
      pump();
    } catch (e) {
      if (id !== this.generation) return;
      console.warn(e);
      this.stop(
        {
          NotAllowedError: 'Camera blocked. Allow camera access.',
          NotReadableError: 'Camera is in use. Close other apps using it.',
          NotFoundError: 'Camera not found. Check the connection.',
        }[e.name] || 'Could not start the camera. Try again.',
      );
    }
  }
}
