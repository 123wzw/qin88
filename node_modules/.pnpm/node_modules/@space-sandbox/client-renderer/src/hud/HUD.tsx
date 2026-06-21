import React, { useMemo, useState, useEffect } from 'react';
import { GameMode } from '../types';
import type { PlayerState, TargetInfo, PlanetRenderData } from '../types';
import type { Ecosystem, Species } from '@space-sandbox/ecology-engine';
import type { DiscoveryClient } from '../net/DiscoveryClient';
import { EcosystemPanel } from './EcosystemPanel';
import { BiosamplePanel } from './BiosamplePanel';

interface HUDProps {
  playerState: PlayerState;
  target: TargetInfo | null;
  planets: PlanetRenderData[];
  onModeChange: (mode: GameMode) => void;
  onDiscoveryRecord: () => void;
  onBeaconPlace: () => void;
  client?: DiscoveryClient;
  ecosystem?: Ecosystem | null;
  onHunt?: (speciesId: string, amount: number) => void;
  onIntroduceSpecies?: (species: Species) => void;
}

type TabType = 'navigation' | 'ecosystem' | 'biosample' | 'map';

const Gauge: React.FC<{
  value: number;
  max: number;
  label: string;
  color: string;
  unit: string;
}> = ({ value, max, label, color, unit }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const displayValue = value.toLocaleString(undefined, { maximumFractionDigits: 1 });

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4
      }}>
        <span style={{
          color: '#a0aec0',
          fontSize: 11,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: 0.5
        }}>
          {label}
        </span>
        <span style={{
          color: color,
          fontSize: 13,
          fontWeight: 700,
          fontFamily: 'monospace'
        }}>
          {displayValue} {unit}
        </span>
      </div>
      <div style={{
        width: '100%',
        height: 8,
        backgroundColor: 'rgba(26, 32, 44, 0.8)',
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid rgba(74, 85, 104, 0.5)'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: 4,
          transition: 'width 0.2s ease-out',
          boxShadow: `0 0 10px ${color}50`
        }} />
      </div>
    </div>
  );
};

const MiniMap: React.FC<{
  planets: PlanetRenderData[];
  playerPosition: { x: number; y: number; z: number };
  target: TargetInfo | null;
}> = ({ planets, playerPosition, target }) => {
  const mapSize = 180;
  const scale = 0.02;

  const projectedPoints = useMemo(() => {
    return planets.map(planet => {
      const dx = planet.localPosition.x - playerPosition.x;
      const dz = planet.localPosition.z - playerPosition.z;
      return {
        id: planet.id,
        name: planet.name,
        x: mapSize / 2 + dx * scale,
        y: mapSize / 2 + dz * scale,
        isTarget: target?.id === planet.id
      };
    }).filter(p =>
      p.x >= 0 && p.x <= mapSize && p.y >= 0 && p.y <= mapSize
    );
  }, [planets, playerPosition, target, mapSize, scale]);

  return (
    <div style={{
      width: mapSize,
      height: mapSize,
      backgroundColor: 'rgba(11, 17, 32, 0.9)',
      borderRadius: 8,
      border: '1px solid rgba(74, 85, 104, 0.6)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <svg width={mapSize} height={mapSize} style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(74, 85, 104, 0.3)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        <line
          x1={mapSize / 2} y1={0}
          x2={mapSize / 2} y2={mapSize}
          stroke="rgba(99, 179, 237, 0.3)" strokeWidth="1"
        />
        <line
          x1={0} y1={mapSize / 2}
          x2={mapSize} y2={mapSize / 2}
          stroke="rgba(99, 179, 237, 0.3)" strokeWidth="1"
        />
      </svg>

      {projectedPoints.map(point => (
        <div
          key={point.id}
          title={point.name}
          style={{
            position: 'absolute',
            left: point.x - (point.isTarget ? 6 : 4),
            top: point.y - (point.isTarget ? 6 : 4),
            width: point.isTarget ? 12 : 8,
            height: point.isTarget ? 12 : 8,
            borderRadius: '50%',
            backgroundColor: point.isTarget ? '#f56565' : '#48bb78',
            boxShadow: point.isTarget
              ? '0 0 12px #f56565, 0 0 4px #fff'
              : '0 0 6px rgba(72, 187, 120, 0.6)',
            border: point.isTarget ? '2px solid #fff' : 'none'
          }}
        />
      ))}

      <div style={{
        position: 'absolute',
        left: mapSize / 2 - 6,
        top: mapSize / 2 - 6,
        width: 12,
        height: 12
      }}>
        <svg width="12" height="12" viewBox="0 0 12 12">
          <polygon
            points="6,0 10,10 6,8 2,10"
            fill="#63b3ed"
            stroke="#fff"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
};

const ModeButton: React.FC<{
  mode: GameMode;
  currentMode: GameMode;
  label: string;
  onClick: () => void;
}> = ({ mode, currentMode, label, onClick }) => {
  const isActive = mode === currentMode;

  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 12px',
        border: `1px solid ${isActive ? '#4299e1' : 'rgba(74, 85, 104, 0.5)'}`,
        borderRadius: 6,
        backgroundColor: isActive ? 'rgba(66, 153, 225, 0.2)' : 'rgba(26, 32, 44, 0.6)',
        color: isActive ? '#63b3ed' : '#a0aec0',
        fontSize: 11,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.2s',
        textTransform: 'uppercase',
        letterSpacing: 0.5
      }}
    >
      {label}
    </button>
  );
};

const ActionButton: React.FC<{
  label: string;
  icon: string;
  onClick: () => void;
  color?: string;
}> = ({ label, icon, onClick, color = '#63b3ed' }) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: '10px 14px',
        border: `1px solid ${color}50`,
        borderRadius: 8,
        backgroundColor: 'rgba(26, 32, 44, 0.7)',
        color: '#e2e8f0',
        fontSize: 10,
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s',
        minWidth: 70
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = `${color}20`;
        e.currentTarget.style.borderColor = color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(26, 32, 44, 0.7)';
        e.currentTarget.style.borderColor = `${color}50`;
      }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span>
      <span style={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</span>
    </button>
  );
};

const formatDistance = (distance: number): string => {
  if (distance > 1e9) return `${(distance / 1e9).toFixed(2)} Gm`;
  if (distance > 1e6) return `${(distance / 1e6).toFixed(2)} Mm`;
  if (distance > 1e3) return `${(distance / 1e3).toFixed(2)} km`;
  return `${distance.toFixed(1)} m`;
};

const formatTime = (seconds: number): string => {
  if (!isFinite(seconds) || seconds < 0) return '--';
  if (seconds > 365 * 24 * 3600) return `${(seconds / (365 * 24 * 3600)).toFixed(1)} 年`;
  if (seconds > 24 * 3600) return `${(seconds / (24 * 3600)).toFixed(1)} 天`;
  if (seconds > 3600) return `${(seconds / 3600).toFixed(1)} 小时`;
  if (seconds > 60) return `${(seconds / 60).toFixed(1)} 分钟`;
  return `${seconds.toFixed(1)} 秒`;
};

const TabButton: React.FC<{
  tab: TabType;
  active: boolean;
  label: string;
  icon: string;
  onClick: () => void;
}> = ({ active, label, icon, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        padding: '8px 16px',
        border: `1px solid ${active ? '#4299e1' : 'rgba(74, 85, 104, 0.5)'}`,
        borderRadius: 8,
        backgroundColor: active ? 'rgba(66, 153, 225, 0.2)' : 'rgba(26, 32, 44, 0.6)',
        color: active ? '#63b3ed' : '#a0aec0',
        fontSize: 10,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.2s',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        minWidth: 70
      }}
    >
      <span style={{ fontSize: 16 }}>{icon}</span>
      <span>{label}</span>
    </button>
  );
};

export const HUD: React.FC<HUDProps> = ({
  playerState,
  target,
  planets,
  onModeChange,
  onDiscoveryRecord,
  onBeaconPlace,
  client,
  ecosystem,
  onHunt,
  onIntroduceSpecies
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('navigation');
  const [showEcosystemPanel, setShowEcosystemPanel] = useState(false);
  const [showBiosamplePanel, setShowBiosamplePanel] = useState(false);

  useEffect(() => {
    if (playerState.mode === GameMode.PLANET_SURFACE || playerState.onPlanetSurface) {
      setActiveTab('ecosystem');
    }
  }, [playerState.mode, playerState.onPlanetSurface]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    if (tab === 'ecosystem') {
      setShowEcosystemPanel(true);
      setShowBiosamplePanel(false);
    } else if (tab === 'biosample') {
      setShowBiosamplePanel(true);
      setShowEcosystemPanel(false);
    } else {
      setShowEcosystemPanel(false);
      setShowBiosamplePanel(false);
    }
  };

  const speed = useMemo(() => {
    return Math.sqrt(
      playerState.velocity.x ** 2 +
      playerState.velocity.y ** 2 +
      playerState.velocity.z ** 2
    );
  }, [playerState.velocity]);

  const altitude = useMemo(() => {
    return Math.sqrt(
      playerState.position.x ** 2 +
      playerState.position.y ** 2 +
      playerState.position.z ** 2
    );
  }, [playerState.position]);

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>
      <div style={{
        position: 'absolute',
        top: 16,
        left: 16,
        pointerEvents: 'auto'
      }}>
        <div style={{
          width: 280,
          padding: 16,
          backgroundColor: 'rgba(11, 17, 32, 0.85)',
          backdropFilter: 'blur(10px)',
          borderRadius: 12,
          border: '1px solid rgba(74, 85, 104, 0.4)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 16,
            paddingBottom: 12,
            borderBottom: '1px solid rgba(74, 85, 104, 0.3)'
          }}>
            <span style={{ fontSize: 16 }}>🚀</span>
            <span style={{
              color: '#e2e8f0',
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 0.5
            }}>
              飞船状态
            </span>
            <span style={{
              marginLeft: 'auto',
              padding: '2px 8px',
              backgroundColor: playerState.mode === GameMode.FREIGHT
                ? 'rgba(72, 187, 120, 0.2)'
                : playerState.mode === GameMode.ORBIT
                  ? 'rgba(66, 153, 225, 0.2)'
                  : 'rgba(237, 137, 54, 0.2)',
              borderRadius: 4,
              color: playerState.mode === GameMode.FREIGHT
                ? '#68d391'
                : playerState.mode === GameMode.ORBIT
                  ? '#63b3ed'
                  : '#f6ad55',
              fontSize: 10,
              fontWeight: 600
            }}>
              {playerState.mode}
            </span>
          </div>

          <Gauge
            label="速度"
            value={speed}
            max={10000}
            color="#48bb78"
            unit="m/s"
          />

          <Gauge
            label="高度"
            value={altitude}
            max={100000}
            color="#4299e1"
            unit="m"
          />

          <Gauge
            label="燃料"
            value={playerState.fuelMass}
            max={4000}
            color="#ed8936"
            unit="kg"
          />

          <Gauge
            label="Δv 剩余"
            value={playerState.deltaVRemaining}
            max={10000}
            color="#9f7aea"
            unit="m/s"
          />
        </div>
      </div>

      <div style={{
        position: 'absolute',
        top: 16,
        right: 16,
        pointerEvents: 'auto'
      }}>
        <div style={{
          padding: 16,
          backgroundColor: 'rgba(11, 17, 32, 0.85)',
          backdropFilter: 'blur(10px)',
          borderRadius: 12,
          border: '1px solid rgba(74, 85, 104, 0.4)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12
          }}>
            <span style={{ fontSize: 16 }}>🗺️</span>
            <span style={{
              color: '#e2e8f0',
              fontSize: 13,
              fontWeight: 700
            }}>星系图</span>
          </div>

          <MiniMap
            planets={planets}
            playerPosition={playerState.position}
            target={target}
          />

          <div style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: '1px solid rgba(74, 85, 104, 0.3)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 10,
            color: '#718096'
          }}>
            <div>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#48bb78', marginRight: 4, verticalAlign: 'middle' }} />
              行星
            </div>
            <div>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#f56565', marginRight: 4, verticalAlign: 'middle' }} />
              目标
            </div>
          </div>
        </div>
      </div>

      {target && (
        <div style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'auto'
        }}>
          <div style={{
            padding: '14px 24px',
            backgroundColor: 'rgba(11, 17, 32, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: 12,
            border: '1px solid rgba(66, 153, 225, 0.5)',
            boxShadow: '0 0 30px rgba(66, 153, 225, 0.2)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24
            }}>
              <div>
                <div style={{
                  color: '#a0aec0',
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  marginBottom: 4
                }}>
                  当前目标
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  <span style={{ fontSize: 18 }}>
                    {target.type === 'star' ? '⭐' : target.type === 'planet' ? '🪐' : target.type === 'station' ? '🛰️' : '📍'}
                  </span>
                  <span style={{
                    color: '#fff',
                    fontSize: 18,
                    fontWeight: 700
                  }}>
                    {target.name}
                  </span>
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: 24
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    color: '#718096',
                    fontSize: 9,
                    textTransform: 'uppercase',
                    marginBottom: 4
                  }}>距离</div>
                  <div style={{
                    color: '#63b3ed',
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: 'monospace'
                  }}>
                    {formatDistance(target.distance)}
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    color: '#718096',
                    fontSize: 9,
                    textTransform: 'uppercase',
                    marginBottom: 4
                  }}>到达时间</div>
                  <div style={{
                    color: '#48bb78',
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: 'monospace'
                  }}>
                    {formatTime(target.eta)}
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    color: '#718096',
                    fontSize: 9,
                    textTransform: 'uppercase',
                    marginBottom: 4
                  }}>所需 Δv</div>
                  <div style={{
                    color: '#f6ad55',
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: 'monospace'
                  }}>
                    {target.deltaVRequired.toFixed(0)} m/s
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEcosystemPanel && ecosystem && (
        <EcosystemPanel
          ecosystem={ecosystem}
          onClose={() => {
            setShowEcosystemPanel(false);
            setActiveTab('navigation');
          }}
          onHunt={onHunt || (() => {})}
          onIntroduceSpecies={onIntroduceSpecies || (() => {})}
        />
      )}

      {showBiosamplePanel && client && (
        <BiosamplePanel
          client={client}
          onClose={() => {
            setShowBiosamplePanel(false);
            setActiveTab('navigation');
          }}
        />
      )}

      <div style={{
        position: 'absolute',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'auto'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12
        }}>
          <div style={{
            display: 'flex',
            gap: 8,
            padding: '8px 12px',
            backgroundColor: 'rgba(11, 17, 32, 0.85)',
            backdropFilter: 'blur(10px)',
            borderRadius: 10,
            border: '1px solid rgba(74, 85, 104, 0.4)'
          }}>
            <ModeButton
              mode={GameMode.FREIGHT}
              currentMode={playerState.mode}
              label="星系"
              onClick={() => onModeChange(GameMode.FREIGHT)}
            />
            <ModeButton
              mode={GameMode.ORBIT}
              currentMode={playerState.mode}
              label="轨道"
              onClick={() => onModeChange(GameMode.ORBIT)}
            />
            <ModeButton
              mode={GameMode.PLANET_SURFACE}
              currentMode={playerState.mode}
              label="行星"
              onClick={() => onModeChange(GameMode.PLANET_SURFACE)}
            />
          </div>

          <div style={{
            display: 'flex',
            gap: 8,
            padding: '8px 12px',
            backgroundColor: 'rgba(11, 17, 32, 0.85)',
            backdropFilter: 'blur(10px)',
            borderRadius: 10,
            border: '1px solid rgba(74, 85, 104, 0.4)'
          }}>
            <TabButton
              tab="navigation"
              active={activeTab === 'navigation'}
              label="导航"
              icon="🧭"
              onClick={() => handleTabChange('navigation')}
            />
            <TabButton
              tab="ecosystem"
              active={activeTab === 'ecosystem'}
              label="生态"
              icon="🌍"
              onClick={() => handleTabChange('ecosystem')}
            />
            <TabButton
              tab="biosample"
              active={activeTab === 'biosample'}
              label="样本"
              icon="🧬"
              onClick={() => handleTabChange('biosample')}
            />
            <TabButton
              tab="map"
              active={activeTab === 'map'}
              label="地图"
              icon="🗺️"
              onClick={() => handleTabChange('map')}
            />
          </div>

          {activeTab === 'navigation' && (
            <div style={{
              display: 'flex',
              gap: 10,
              padding: '8px 12px',
              backgroundColor: 'rgba(11, 17, 32, 0.85)',
              backdropFilter: 'blur(10px)',
              borderRadius: 10,
              border: '1px solid rgba(74, 85, 104, 0.4)'
            }}>
              <ActionButton
                label="发现记录"
                icon="🔭"
                onClick={onDiscoveryRecord}
                color="#9f7aea"
              />
              <ActionButton
                label="放置信标"
                icon="📍"
                onClick={onBeaconPlace}
                color="#ed64a6"
              />
            </div>
          )}
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        pointerEvents: 'auto'
      }}>
        <div style={{
          padding: 12,
          backgroundColor: 'rgba(11, 17, 32, 0.8)',
          borderRadius: 8,
          border: '1px solid rgba(74, 85, 104, 0.3)',
          fontSize: 10,
          color: '#718096',
          lineHeight: 1.8,
          maxWidth: 240
        }}>
          <div style={{ color: '#a0aec0', fontWeight: 600, marginBottom: 6 }}>
            ⌨️ 控制
          </div>
          <div><span style={{ color: '#63b3ed' }}>W/S</span> - 主推进/反推</div>
          <div><span style={{ color: '#63b3ed' }}>A/D</span> - 偏航</div>
          <div><span style={{ color: '#63b3ed' }}>Q/E</span> - 滚转</div>
          <div><span style={{ color: '#63b3ed' }}>R/F</span> - 俯仰</div>
          <div><span style={{ color: '#63b3ed' }}>Space</span> - 自动减速</div>
          <div><span style={{ color: '#63b3ed' }}>V</span> - 切换视角</div>
          <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(74, 85, 104, 0.2)' }}>
            <span style={{ color: '#63b3ed' }}>右键拖动</span> - 视角旋转
          </div>
          <div><span style={{ color: '#63b3ed' }}>滚轮</span> - 缩放</div>
          <div><span style={{ color: '#63b3ed' }}>左键点击</span> - 选择目标</div>
        </div>
      </div>
    </div>
  );
};
