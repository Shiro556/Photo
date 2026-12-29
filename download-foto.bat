@echo off
cd /d "%~dp0assets\images"
curl -fL "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-1.jpg >nul || echo GAGAL: hero-1.jpg
curl -fL "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-2.jpg >nul || echo GAGAL: hero-2.jpg
curl -fL "https://images.unsplash.com/photo-1519741497674-611481863552?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-3.jpg >nul || echo GAGAL: hero-3.jpg
curl -fL "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-4.jpg >nul || echo GAGAL: hero-4.jpg
curl -fL "https://images.unsplash.com/photo-1469474968028-56623f02e42e?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-5.jpg >nul || echo GAGAL: hero-5.jpg
curl -fL "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?fm=jpg&q=80&w=2000" -o tmp.jpg && move /y tmp.jpg hero-6.jpg >nul || echo GAGAL: hero-6.jpg
curl -fL "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg portrait-1.jpg >nul || echo GAGAL: portrait-1.jpg
curl -fL "https://images.unsplash.com/photo-1534528741775-53994a69daeb?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg portrait-2.jpg >nul || echo GAGAL: portrait-2.jpg
curl -fL "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg portrait-3.jpg >nul || echo GAGAL: portrait-3.jpg
curl -fL "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg landscape-1.jpg >nul || echo GAGAL: landscape-1.jpg
curl -fL "https://images.unsplash.com/photo-1469474968028-56623f02e42e?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg landscape-2.jpg >nul || echo GAGAL: landscape-2.jpg
curl -fL "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg street-1.jpg >nul || echo GAGAL: street-1.jpg
curl -fL "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg street-2.jpg >nul || echo GAGAL: street-2.jpg
curl -fL "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg event-1.jpg >nul || echo GAGAL: event-1.jpg
curl -fL "https://images.unsplash.com/photo-1519741497674-611481863552?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg event-2.jpg >nul || echo GAGAL: event-2.jpg
curl -fL "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?fm=jpg&q=80&w=1400" -o tmp.jpg && move /y tmp.jpg about.jpg >nul || echo GAGAL: about.jpg
curl -fL "https://images.unsplash.com/photo-1519741497674-611481863552?fm=jpg&q=80&w=1280&h=720&fit=crop" -o tmp.jpg && move /y tmp.jpg video-1.jpg >nul || echo GAGAL: video-1.jpg
curl -fL "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?fm=jpg&q=80&w=1280&h=720&fit=crop" -o tmp.jpg && move /y tmp.jpg video-2.jpg >nul || echo GAGAL: video-2.jpg
curl -fL "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fm=jpg&q=80&w=1280&h=720&fit=crop" -o tmp.jpg && move /y tmp.jpg video-3.jpg >nul || echo GAGAL: video-3.jpg
echo Selesai.
pause
