import React, { useState, useEffect } from 'react';
import './RickCountdown.css';
import picoRick from '../public/picko_rick.png'

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Agregamos las propiedades que recibirá el componente
interface RickCountdownProps {
  mediaUrl?: string; // Campo opcional para el link de YouTube
}

const RickCountdown: React.FC<RickCountdownProps> = ({ mediaUrl }) => {
  const targetDate = new Date('2026-05-25T00:00:00').getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate - new Date().getTime();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const padNumber = (num: number): string => num.toString().padStart(2, '0');

  // Función mágica para extraer el ID del video de casi cualquier link de YouTube
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = mediaUrl ? getYouTubeId(mediaUrl) : null;

  return (
    <div className="rick-container">
      
      {/* Fondo animado de YouTube */}
      {videoId && (
        <div className="video-background-wrapper">
          <div className="video-overlay"></div>
          <iframe
            className="video-background"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&showinfo=0&rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
      )}

      {/* Contenido Principal */}
      <div className="content-wrapper">
        <div className="rick-image-wrapper">
          <img 
            src={picoRick} /* <-- Reemplaza con tu ruta */
            alt="Rick Sanchez" 
            className="rick-image" 
          />
        </div>

        <h1 className="rick-title">Temporada 9: Cuenta Regresiva</h1>

        <div className="countdown-wrapper">
          <div className="time-box">
            <span className="time-value">{padNumber(timeLeft.days)}</span>
            <span className="time-label">Días</span>
          </div>
          <div className="time-separator">:</div>
          <div className="time-box">
            <span className="time-value">{padNumber(timeLeft.hours)}</span>
            <span className="time-label">Horas</span>
          </div>
          <div className="time-separator">:</div>
          <div className="time-box">
            <span className="time-value">{padNumber(timeLeft.minutes)}</span>
            <span className="time-label">Min</span>
          </div>
          <div className="time-separator">:</div>
          <div className="time-box">
            <span className="time-value">{padNumber(timeLeft.seconds)}</span>
            <span className="time-label">Seg</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RickCountdown;