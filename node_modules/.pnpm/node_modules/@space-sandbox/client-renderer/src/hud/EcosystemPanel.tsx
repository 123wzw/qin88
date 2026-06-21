import React, { useState } from 'react';
import type { Ecosystem, Species, Population, EcologyEvent } from '@space-sandbox/ecology-engine';
import { SpeciesDetailModal } from './SpeciesDetailModal';

const trophicIcons: Record<string, string> = {
  producer: '🌱',
  primary_consumer: '🐰',
  secondary_consumer: '🦊',
  top_predator: '🦁',
  apex_predator: '🦁',
  decomposer: '🍄'
};

const trophicLabels: Record<string, string> = {
  producer: '生产者',
  primary_consumer: '初级消费者',
  secondary_consumer: '次级消费者',
  top_predator: '顶级掠食者',
  apex_predator: '顶级掠食者',
  decomposer: '分解者'
};

const rarityColors: Record<string, string> = {
  common: '#a0aec0',
  uncommon: '#68d391',
  rare: '#63b3ed',
  endangered: '#f6ad55',
  extinct: '#f56565'
};

const severityColors: Record<string, string> = {
  low: '#68d391',
  medium: '#f6ad55',
  high: '#ed8936',
  critical: '#f56565'
};

const eventTypeLabels: Record<string, string> = {
  population_boom: '种群爆发',
  population_crash: '种群崩溃',
  extinction: '物种灭绝',
  species_introduction: '物种引入',
  invasive_outbreak: '入侵爆发',
  competitive_exclusion: '竞争排斥',
  biodiversity_shift: '生物多样性变化',
  ecosystem_instability: '生态系统不稳定'
};

interface EcosystemPanelProps {
  ecosystem: Ecosystem;
  onClose: () => void;
  onHunt: (speciesId: string, amount: number) => void;
  onIntroduceSpecies: (species: Species) => void;
}

const EnvCard: React.FC<{
  label: string;
  value: string;
  icon: string;
  color?: string;
}> = ({ label, value, icon, color = '#63b3ed' }) => (
  <div style={{
    flex: 1,
    minWidth: 100,
    padding: 12,
    backgroundColor: 'rgba(26, 32, 44, 0.6)',
    border: '1px solid rgba(74, 85, 104, 0.3)',
    borderRadius: 8
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
      <span style={{ fontSize: 16 }}>{icon}</span>
      <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </span>
    </div>
    <div style={{ color, fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>
      {value}
    </div>
  </div>
);

export const EcosystemPanel: React.FC<EcosystemPanelProps> = ({
  ecosystem,
  onClose,
  onHunt,
  onIntroduceSpecies
}) => {
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [showIntroduceModal, setShowIntroduceModal] = useState(false);
  const [huntAmount, setHuntAmount] = useState<Record<string, number>>({});

  const getTrendIcon = (speciesId: string): string => {
    const pop = ecosystem.populations[speciesId];
    if (!pop || pop.history.length < 3) return '→';

    const recent = pop.history.slice(-5);
    const first = recent[0].count;
    const last = recent[recent.length - 1].count;
    const change = (last - first) / Math.max(1, first);

    if (change > 0.05) return '↑';
    if (change < -0.05) return '↓';
    return '→';
  };

  const getTrendColor = (speciesId: string): string => {
    const trend = getTrendIcon(speciesId);
    if (trend === '↑') return '#68d391';
    if (trend === '↓') return '#f56565';
    return '#a0aec0';
  };

  const latestStep = ecosystem.history.length > 0
    ? ecosystem.history[ecosystem.history.length - 1]
    : null;

  const biodiversityIndex = latestStep?.biodiversityIndex ?? 0;
  const stabilityIndex = latestStep?.stabilityIndex ?? 0;
  const recentEvents = [...ecosystem.events].reverse().slice(0, 10);

  const handleHunt = (speciesId: string) => {
    const amount = huntAmount[speciesId] || 10;
    onHunt(speciesId, amount);
  };

  return (
    <>
      <div style={{
        position: 'absolute',
        top: 16,
        right: 16,
        bottom: 100,
        width: 440,
        backgroundColor: 'rgba(11, 17, 32, 0.92)',
        backdropFilter: 'blur(10px)',
        borderRadius: 12,
        border: '1px solid rgba(74, 85, 104, 0.4)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'auto'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          borderBottom: '1px solid rgba(74, 85, 104, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>🌍</span>
            <span style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 700 }}>行星生态系统</span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#a0aec0',
              fontSize: 18,
              cursor: 'pointer',
              padding: 4,
              lineHeight: 1
            }}
          >
            ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{
              color: '#a0aec0',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 10
            }}>
              环境参数
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <EnvCard
                label="温度"
                value={`${ecosystem.environment.temperature.toFixed(1)} K`}
                icon="🌡️"
                color="#f6ad55"
              />
              <EnvCard
                label="降水"
                value={`${(ecosystem.environment.precipitation * 100).toFixed(0)}%`}
                icon="💧"
                color="#63b3ed"
              />
              <EnvCard
                label="氧气"
                value={`${(ecosystem.environment.oxygenLevel * 100).toFixed(1)}%`}
                icon="💨"
                color="#68d391"
              />
              <EnvCard
                label="生物多样性"
                value={(biodiversityIndex * 100).toFixed(0)}
                icon="🧬"
                color="#9f7aea"
              />
              <EnvCard
                label="稳定性"
                value={`${(stabilityIndex * 100).toFixed(0)}%`}
                icon="⚖️"
                color={stabilityIndex > 0.6 ? '#68d391' : stabilityIndex > 0.3 ? '#f6ad55' : '#f56565'}
              />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{
              color: '#a0aec0',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 10
            }}>
              种群列表 ({ecosystem.species.filter((s: Species) => !s.extinct).length} 种)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {ecosystem.species
                .filter((s: Species) => !s.extinct)
                .map((species: Species) => {
                  const pop: Population | undefined = ecosystem.populations[species.id];
                  const count = pop?.count ?? 0;
                  const carryingCap = ecosystem.carryingCapacities[species.id] ?? species.carryingCapacity;
                  const ratio = count / Math.max(1, carryingCap);

                  return (
                    <div
                      key={species.id}
                      onClick={() => setSelectedSpecies(species)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: 10,
                        backgroundColor: 'rgba(26, 32, 44, 0.6)',
                        border: '1px solid rgba(74, 85, 104, 0.3)',
                        borderRadius: 8,
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(45, 55, 72, 0.8)';
                        e.currentTarget.style.borderColor = 'rgba(99, 179, 237, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(26, 32, 44, 0.6)';
                        e.currentTarget.style.borderColor = 'rgba(74, 85, 104, 0.3)';
                      }}
                    >
                      <span style={{ fontSize: 20 }}>{trophicIcons[species.trophicLevel] || '🦎'}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600 }}>
                            {species.name}
                          </span>
                          {species.isInvasive && (
                            <span style={{
                              padding: '1px 6px',
                              backgroundColor: 'rgba(237, 100, 166, 0.2)',
                              border: '1px solid rgba(237, 100, 166, 0.4)',
                              borderRadius: 3,
                              color: '#ed64a6',
                              fontSize: 9,
                              fontWeight: 600
                            }}>
                              入侵
                            </span>
                          )}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                          <span style={{ color: '#718096', fontSize: 10 }}>
                            {trophicLabels[species.trophicLevel] || species.trophicLevel}
                          </span>
                          <span style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: rarityColors[(species as unknown as { rarity?: string }).rarity as keyof typeof rarityColors] || '#a0aec0'
                          }} />
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{
                            color: getTrendColor(species.id),
                            fontSize: 16,
                            fontWeight: 700
                          }}>
                            {getTrendIcon(species.id)}
                          </span>
                          <span style={{
                            color: '#e2e8f0',
                            fontSize: 13,
                            fontWeight: 700,
                            fontFamily: 'monospace'
                          }}>
                            {Math.round(count).toLocaleString()}
                          </span>
                        </div>
                        <div style={{
                          width: 60,
                          height: 3,
                          backgroundColor: 'rgba(74, 85, 104, 0.3)',
                          borderRadius: 2,
                          overflow: 'hidden',
                          marginTop: 4,
                          marginLeft: 'auto'
                        }}>
                          <div style={{
                            width: `${Math.min(100, ratio * 100)}%`,
                            height: '100%',
                            backgroundColor: ratio > 0.8 ? '#f56565' : ratio > 0.5 ? '#f6ad55' : '#68d391',
                            borderRadius: 2
                          }} />
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <input
                          type="number"
                          value={huntAmount[species.id] || 10}
                          onChange={(e) => setHuntAmount(prev => ({
                            ...prev,
                            [species.id]: Math.max(1, parseInt(e.target.value) || 1)
                          }))}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            width: 50,
                            padding: '4px 6px',
                            backgroundColor: 'rgba(45, 55, 72, 0.8)',
                            border: '1px solid rgba(74, 85, 104, 0.4)',
                            borderRadius: 4,
                            color: '#e2e8f0',
                            fontSize: 11,
                            textAlign: 'center'
                          }}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleHunt(species.id);
                          }}
                          style={{
                            padding: '4px 8px',
                            backgroundColor: 'rgba(237, 100, 100, 0.15)',
                            border: '1px solid rgba(237, 100, 100, 0.4)',
                            borderRadius: 4,
                            color: '#fc8181',
                            fontSize: 10,
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          捕猎
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          <div>
            <div style={{
              color: '#a0aec0',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 10
            }}>
              事件时间线
            </div>
            {recentEvents.length === 0 ? (
              <div style={{ color: '#718096', fontSize: 11, textAlign: 'center', padding: 20 }}>
                暂无生态事件
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {recentEvents.map((event: EcologyEvent) => (
                  <div
                    key={event.id}
                    style={{
                      display: 'flex',
                      gap: 10,
                      padding: 10,
                      backgroundColor: 'rgba(26, 32, 44, 0.6)',
                      borderLeft: `3px solid ${severityColors[event.severity]}`,
                      borderRadius: 6
                    }}
                  >
                    <div style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: severityColors[event.severity],
                      marginTop: 5,
                      flexShrink: 0
                    }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ color: '#e2e8f0', fontSize: 11, fontWeight: 600 }}>
                          {eventTypeLabels[event.type] || event.type}
                        </span>
                        <span style={{
                          padding: '1px 6px',
                          backgroundColor: `${severityColors[event.severity]}20`,
                          borderRadius: 3,
                          color: severityColors[event.severity],
                          fontSize: 9,
                          fontWeight: 600
                        }}>
                          {event.severity}
                        </span>
                      </div>
                      <div style={{ color: '#a0aec0', fontSize: 10, marginTop: 2 }}>
                        {event.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: 8,
          padding: 12,
          borderTop: '1px solid rgba(74, 85, 104, 0.3)'
        }}>
          <button
            onClick={() => {}}
            style={{
              flex: 1,
              padding: '10px 16px',
              backgroundColor: 'rgba(237, 100, 100, 0.15)',
              border: '1px solid rgba(237, 100, 100, 0.4)',
              borderRadius: 8,
              color: '#fc8181',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🎯 捕猎
          </button>
          <button
            onClick={() => setShowIntroduceModal(true)}
            style={{
              flex: 1,
              padding: '10px 16px',
              backgroundColor: 'rgba(159, 122, 234, 0.15)',
              border: '1px solid rgba(159, 122, 234, 0.4)',
              borderRadius: 8,
              color: '#b794f4',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🌱 引入物种
          </button>
        </div>
      </div>

      {selectedSpecies && (
        <SpeciesDetailModal
          species={selectedSpecies}
          population={ecosystem.populations[selectedSpecies.id]}
          carryingCapacity={ecosystem.carryingCapacities[selectedSpecies.id]}
          onClose={() => setSelectedSpecies(null)}
          onHunt={(amount) => {
            onHunt(selectedSpecies.id, amount);
          }}
          onCollectSample={() => {}}
        />
      )}

      {showIntroduceModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          pointerEvents: 'auto'
        }}>
          <div style={{
            width: 400,
            backgroundColor: 'rgba(11, 17, 32, 0.98)',
            borderRadius: 12,
            border: '1px solid rgba(74, 85, 104, 0.4)',
            padding: 20
          }}>
            <h3 style={{ color: '#e2e8f0', fontSize: 16, margin: '0 0 16px 0' }}>引入外来物种</h3>
            <p style={{ color: '#a0aec0', fontSize: 12, lineHeight: 1.6, marginBottom: 16 }}>
              引入外来物种可能对本地生态系统造成不可预测的影响，请谨慎操作。
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowIntroduceModal(false)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(74, 85, 104, 0.3)',
                  border: '1px solid rgba(74, 85, 104, 0.5)',
                  borderRadius: 6,
                  color: '#a0aec0',
                  fontSize: 12,
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
              <button
                onClick={() => setShowIntroduceModal(false)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(159, 122, 234, 0.2)',
                  border: '1px solid rgba(159, 122, 234, 0.5)',
                  borderRadius: 6,
                  color: '#b794f4',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                确认引入
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
