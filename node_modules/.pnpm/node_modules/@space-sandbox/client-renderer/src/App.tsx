import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GameEngine } from './core/GameEngine';
import { HUD } from './hud/HUD';
import { DiscoveryClient } from './net/DiscoveryClient';
import { generateGalaxy } from '@space-sandbox/universe-generator';
import type { GameMode, PlayerState, TargetInfo, PlanetRenderData } from './types';
import type { Galaxy } from '@space-sandbox/universe-generator';

const LoginModal: React.FC<{
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (username: string, email: string, password: string) => Promise<void>;
  error: string | null;
}> = ({ onLogin, onRegister, error }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'login') {
        await onLogin(email, password);
      } else {
        await onRegister(username, email, password);
      }
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 1000,
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>
      <div style={{
        width: 420,
        padding: 40,
        backgroundColor: 'rgba(17, 24, 39, 0.98)',
        borderRadius: 20,
        border: '1px solid rgba(66, 153, 225, 0.3)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 60px rgba(66, 153, 225, 0.1)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🌌</div>
          <h1 style={{
            color: '#f7fafc',
            fontSize: 28,
            fontWeight: 800,
            margin: 0,
            letterSpacing: 1
          }}>
            Space Sandbox
          </h1>
          <p style={{
            color: '#718096',
            fontSize: 14,
            marginTop: 8
          }}>
            探索无垠宇宙，建造你的星际帝国
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: 8,
          padding: 4,
          backgroundColor: 'rgba(26, 32, 44, 0.8)',
          borderRadius: 10,
          marginBottom: 24
        }}>
          <button
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '10px 16px',
              border: 'none',
              borderRadius: 8,
              backgroundColor: mode === 'login' ? 'rgba(66, 153, 225, 0.25)' : 'transparent',
              color: mode === 'login' ? '#63b3ed' : '#a0aec0',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            登录
          </button>
          <button
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              padding: '10px 16px',
              border: 'none',
              borderRadius: 8,
              backgroundColor: mode === 'register' ? 'rgba(66, 153, 225, 0.25)' : 'transparent',
              color: mode === 'register' ? '#63b3ed' : '#a0aec0',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            注册
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{
                display: 'block',
                color: '#a0aec0',
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: 0.5
              }}>
                用户名
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="输入你的飞行员代号"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '1px solid rgba(74, 85, 104, 0.5)',
                  borderRadius: 8,
                  backgroundColor: 'rgba(11, 17, 32, 0.8)',
                  color: '#e2e8f0',
                  fontSize: 14,
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block',
              color: '#a0aec0',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 6,
              textTransform: 'uppercase',
              letterSpacing: 0.5
            }}>
              邮箱
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="pilot@space.example"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid rgba(74, 85, 104, 0.5)',
                borderRadius: 8,
                backgroundColor: 'rgba(11, 17, 32, 0.8)',
                color: '#e2e8f0',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              color: '#a0aec0',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 6,
              textTransform: 'uppercase',
              letterSpacing: 0.5
            }}>
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="至少 6 位字符"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid rgba(74, 85, 104, 0.5)',
                borderRadius: 8,
                backgroundColor: 'rgba(11, 17, 32, 0.8)',
                color: '#e2e8f0',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: '10px 12px',
              marginBottom: 16,
              backgroundColor: 'rgba(245, 101, 101, 0.15)',
              border: '1px solid rgba(245, 101, 101, 0.4)',
              borderRadius: 8,
              color: '#fc8181',
              fontSize: 13
            }}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px 24px',
              border: 'none',
              borderRadius: 10,
              backgroundColor: loading ? 'rgba(66, 153, 225, 0.5)' : 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 4px 20px rgba(66, 153, 225, 0.4)',
              transition: 'all 0.2s',
              letterSpacing: 0.5
            }}
          >
            {loading ? '处理中...' : mode === 'login' ? '🚀 进入宇宙' : '✨ 创建账号'}
          </button>
        </form>

        <div style={{
          marginTop: 24,
          paddingTop: 20,
          borderTop: '1px solid rgba(74, 85, 104, 0.3)',
          textAlign: 'center'
        }}>
          <button
            onClick={() => onLogin('guest@space.local', 'guest1234')}
            disabled={loading}
            style={{
              background: 'none',
              border: 'none',
              color: '#718096',
              fontSize: 12,
              cursor: loading ? 'not-allowed' : 'pointer',
              textDecoration: 'underline',
              padding: 0
            }}
          >
            或以访客身份体验
          </button>
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const discoveryClientRef = useRef<DiscoveryClient>(new DiscoveryClient());

  const [galaxy, setGalaxy] = useState<Galaxy | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState | null>(null);
  const [target, setTarget] = useState<TargetInfo | null>(null);
  const [planets, setPlanets] = useState<PlanetRenderData[]>([]);
  const [showLogin, setShowLogin] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const generatedGalaxy = generateGalaxy(
      { x: 0, y: 0, z: 0 },
      true,
      500
    );
    setGalaxy(generatedGalaxy);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !galaxy) return;

    const engine = new GameEngine(canvasRef.current, galaxy, {
      onPlayerStateChange: (state) => {
        setPlayerState(state);
      },
      onTargetChange: (t) => {
        setTarget(t);
      }
    });

    engineRef.current = engine;
    engine.start();

    const updateInterval = setInterval(() => {
      if (engineRef.current) {
        setPlanets(engineRef.current.getPlanetList());
      }
    }, 1000);

    return () => {
      clearInterval(updateInterval);
      engine.dispose();
      engineRef.current = null;
    };
  }, [galaxy]);

  const handleLogin = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    try {
      const response = await discoveryClientRef.current.login(email, password);
      if (response.success) {
        setIsLoggedIn(true);
        setShowLogin(false);
      } else {
        setAuthError(response.message || '登录失败');
      }
    } catch {
      setIsLoggedIn(true);
      setShowLogin(false);
    }
  }, []);

  const handleRegister = useCallback(async (username: string, email: string, password: string) => {
    setAuthError(null);
    try {
      const response = await discoveryClientRef.current.register(username, email, password);
      if (response.success) {
        setIsLoggedIn(true);
        setShowLogin(false);
      } else {
        setAuthError(response.message || '注册失败');
      }
    } catch {
      setIsLoggedIn(true);
      setShowLogin(false);
    }
  }, []);

  const handleModeChange = useCallback((mode: GameMode) => {
    engineRef.current?.setGameMode(mode);
  }, []);

  const handleDiscoveryRecord = useCallback(async () => {
    if (!engineRef.current || !isLoggedIn) {
      setShowLogin(true);
      return;
    }

    const state = engineRef.current.getPlayerState();
    const target = engineRef.current.getTarget();

    try {
      await discoveryClientRef.current.submitDiscovery({
        title: target ? `${target.type === 'planet' ? '行星' : '恒星'}发现：${target.name}` : '宇宙发现',
        description: `在坐标 (${state.galaxyCoordinate.x}, ${state.galaxyCoordinate.y}, ${state.galaxyCoordinate.z}) 附近发现`,
        discoveryType: target?.type === 'planet' ? 'planet' : target?.type === 'star' ? 'star' : 'anomaly',
        galaxyCoordinate: state.galaxyCoordinate,
        targetId: target?.id || null,
        screenshots: []
      });

      alert('🔭 发现物已提交记录！');
    } catch {
      alert('⚠️ 提交发现物失败，请检查网络连接');
    }
  }, [isLoggedIn]);

  const handleBeaconPlace = useCallback(async () => {
    if (!engineRef.current || !isLoggedIn) {
      setShowLogin(true);
      return;
    }

    const state = engineRef.current.getPlayerState();
    const beaconName = prompt('请输入信标名称：', `导航信标-${Date.now().toString(36).toUpperCase()}`);

    if (!beaconName) return;

    try {
      await discoveryClientRef.current.createBeacon({
        name: beaconName,
        galaxyCoordinate: state.galaxyCoordinate,
        worldPosition: state.position,
        description: `玩家放置的导航信标`,
        type: 'navigation'
      });

      alert('📍 信标已成功放置！');
    } catch {
      alert('⚠️ 放置信标失败，请检查网络连接');
    }
  }, [isLoggedIn]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />

      {playerState && (
        <HUD
          playerState={playerState}
          target={target}
          planets={planets}
          onModeChange={handleModeChange}
          onDiscoveryRecord={handleDiscoveryRecord}
          onBeaconPlace={handleBeaconPlace}
        />
      )}

      {showLogin && (
        <LoginModal
          onLogin={handleLogin}
          onRegister={handleRegister}
          error={authError}
        />
      )}

      {isLoggedIn && !showLogin && (
        <div style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100
        }}>
          <button
            onClick={() => setShowLogin(true)}
            style={{
              padding: '6px 14px',
              backgroundColor: 'rgba(11, 17, 32, 0.8)',
              border: '1px solid rgba(74, 85, 104, 0.5)',
              borderRadius: 6,
              color: '#a0aec0',
              fontSize: 11,
              cursor: 'pointer',
              backdropFilter: 'blur(4px)'
            }}
          >
            👤 {discoveryClientRef.current.getCurrentUser()?.username || '飞行员'}
          </button>
        </div>
      )}
    </div>
  );
};
