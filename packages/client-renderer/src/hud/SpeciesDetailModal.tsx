import React, { useState } from 'react';
import type { Species, Population } from '@space-sandbox/ecology-engine';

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

const bodySizeLabels: Record<string, string> = {
  micro: '微型',
  small: '小型',
  medium: '中型',
  large: '大型',
  giant: '巨型'
};

const rarityColors: Record<string, string> = {
  common: '#a0aec0',
  uncommon: '#68d391',
  rare: '#63b3ed',
  endangered: '#f6ad55',
  extinct: '#f56565'
};

const rarityLabels: Record<string, string> = {
  common: '普通',
  uncommon: '不常见',
  rare: '稀有',
  endangered: '濒危',
  extinct: '已灭绝'
};

const adaptationLabels: Record<string, string> = {
  cold_resistant: '耐寒',
  heat_resistant: '耐热',
  high_oxygen: '高氧适应',
  low_oxygen: '低氧适应',
  aquatic: '水生',
  aerial: '飞行',
  nocturnal: '夜行性',
  camouflage: '伪装',
  venomous: '有毒',
  fast_metabolism: '高代谢',
  slow_metabolism: '低代谢',
  radiation_resistant: '抗辐射'
};

interface SpeciesDetailModalProps {
  species: Species;
  population?: Population;
  carryingCapacity?: number;
  onClose: () => void;
  onHunt: (amount: number) => void;
  onCollectSample: () => void;
}

const InfoRow: React.FC<{ label: string; value: React.ReactNode; color?: string }> = ({
  label,
  value,
  color = '#e2e8f0'
}) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
    <span style={{ color: '#718096', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>
      {label}
    </span>
    <span style={{ color, fontSize: 12, fontWeight: 500 }}>{value}</span>
  </div>
);

export const SpeciesDetailModal: React.FC<SpeciesDetailModalProps> = ({
  species,
  population,
  carryingCapacity,
  onClose,
  onHunt,
  onCollectSample
}) => {
  const [huntAmount, setHuntAmount] = useState(10);

  const currentCount = population?.count ?? 0;
  const cap = carryingCapacity ?? species.carryingCapacity;
  const populationRatio = currentCount / Math.max(1, cap);

  const adaptations = (species as unknown as { adaptations?: string[] }).adaptations || [];
  const scientificName = (species as unknown as { scientificName?: string }).scientificName || species.name;
  const bodySize = (species as unknown as { bodySize?: string }).bodySize || 'medium';
  const hasMedicinalValue = (species as unknown as { hasMedicinalValue?: boolean }).hasMedicinalValue || false;
  const medicinalProperties = (species as unknown as { medicinalProperties?: string[] }).medicinalProperties || [];
  const rarity = (species as unknown as { rarity?: string }).rarity || 'common';

  return (
    <div
      onClick={onClose}
      style={{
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
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 460,
          maxHeight: '85vh',
          backgroundColor: 'rgba(11, 17, 32, 0.98)',
          borderRadius: 12,
          border: '1px solid rgba(74, 85, 104, 0.4)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid rgba(74, 85, 104, 0.3)',
          background: 'linear-gradient(135deg, rgba(66, 153, 225, 0.1) 0%, rgba(159, 122, 234, 0.1) 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: 'rgba(99, 179, 237, 0.15)',
              border: '1px solid rgba(99, 179, 237, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28
            }}>
              {trophicIcons[species.trophicLevel] || '🦎'}
            </div>
            <div>
              <div style={{ color: '#e2e8f0', fontSize: 18, fontWeight: 700 }}>
                {species.name}
              </div>
              <div style={{ color: '#718096', fontSize: 12, fontStyle: 'italic', marginTop: 2 }}>
                {scientificName}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#a0aec0',
              fontSize: 22,
              cursor: 'pointer',
              padding: 4,
              lineHeight: 1
            }}
          >
            ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
            padding: '8px 12px',
            backgroundColor: 'rgba(26, 32, 44, 0.6)',
            borderRadius: 8,
            marginBottom: 16,
            border: '1px solid rgba(74, 85, 104, 0.3)'
          }}>
            <InfoRow
              label="营养级"
              value={trophicLabels[species.trophicLevel] || species.trophicLevel}
              color="#63b3ed"
            />
            <InfoRow
              label="体型"
              value={bodySizeLabels[bodySize] || bodySize}
              color="#68d391"
            />
            <InfoRow
              label="稀有度"
              value={
                <span style={{
                  padding: '2px 8px',
                  backgroundColor: `${rarityColors[rarity]}20`,
                  border: `1px solid ${rarityColors[rarity]}40`,
                  borderRadius: 4,
                  color: rarityColors[rarity],
                  fontSize: 11,
                  fontWeight: 600
                }}>
                  {rarityLabels[rarity] || rarity}
                </span>
              }
            />
            <InfoRow
              label="状态"
              value={species.extinct ? '已灭绝' : species.isInvasive ? '入侵物种' : '本土物种'}
              color={species.extinct ? '#f56565' : species.isInvasive ? '#ed64a6' : '#68d391'}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{
              color: '#a0aec0',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 8
            }}>
              种群状态
            </div>
            <div style={{
              padding: 12,
              backgroundColor: 'rgba(26, 32, 44, 0.6)',
              borderRadius: 8,
              border: '1px solid rgba(74, 85, 104, 0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>
                  {Math.round(currentCount).toLocaleString()}
                </span>
                <span style={{ color: '#718096', fontSize: 11 }}>
                  / {cap.toLocaleString()} 承载力
                </span>
              </div>
              <div style={{
                width: '100%',
                height: 8,
                backgroundColor: 'rgba(74, 85, 104, 0.3)',
                borderRadius: 4,
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${Math.min(100, populationRatio * 100)}%`,
                  height: '100%',
                  backgroundColor: populationRatio > 0.8 ? '#f56565' : populationRatio > 0.5 ? '#f6ad55' : '#68d391',
                  borderRadius: 4,
                  transition: 'width 0.3s ease-out'
                }} />
              </div>
            </div>
          </div>

          {adaptations.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{
                color: '#a0aec0',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                marginBottom: 8
              }}>
                适应特征
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {adaptations.map((trait, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: 'rgba(99, 179, 237, 0.15)',
                      border: '1px solid rgba(99, 179, 237, 0.3)',
                      borderRadius: 6,
                      color: '#63b3ed',
                      fontSize: 11,
                      fontWeight: 500
                    }}
                  >
                    {adaptationLabels[trait] || trait}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <div style={{
              color: '#a0aec0',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 8
            }}>
              Lotka-Volterra 参数
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 8,
              padding: 12,
              backgroundColor: 'rgba(26, 32, 44, 0.6)',
              borderRadius: 8,
              border: '1px solid rgba(74, 85, 104, 0.3)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#9f7aea', fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>r</div>
                <div style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 600 }}>
                  {species.baseGrowthRate.toFixed(3)}
                </div>
                <div style={{ color: '#718096', fontSize: 9, marginTop: 2 }}>增长率</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#f6ad55', fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>a</div>
                <div style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 600 }}>
                  {((species as unknown as { predationRate?: number }).predationRate ?? 0.1).toFixed(3)}
                </div>
                <div style={{ color: '#718096', fontSize: 9, marginTop: 2 }}>捕食率</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#68d391', fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>b</div>
                <div style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 600 }}>
                  {((species as unknown as { predatorEfficiency?: number }).predatorEfficiency ?? 0.1).toFixed(3)}
                </div>
                <div style={{ color: '#718096', fontSize: 9, marginTop: 2 }}>转化效率</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#f56565', fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>m</div>
                <div style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 600 }}>
                  {species.baseMortalityRate.toFixed(3)}
                </div>
                <div style={{ color: '#718096', fontSize: 9, marginTop: 2 }}>死亡率</div>
              </div>
            </div>
          </div>

          {hasMedicinalValue && (
            <div>
              <div style={{
                color: '#a0aec0',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                marginBottom: 8
              }}>
                💊 药用价值
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {medicinalProperties.map((prop, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: 'rgba(159, 122, 234, 0.15)',
                      border: '1px solid rgba(159, 122, 234, 0.3)',
                      borderRadius: 6,
                      color: '#b794f4',
                      fontSize: 11,
                      fontWeight: 500
                    }}
                  >
                    {prop}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          gap: 8,
          padding: 16,
          borderTop: '1px solid rgba(74, 85, 104, 0.3)'
        }}>
          <button
            onClick={onCollectSample}
            style={{
              flex: 1,
              padding: '10px 16px',
              backgroundColor: 'rgba(72, 187, 120, 0.15)',
              border: '1px solid rgba(72, 187, 120, 0.4)',
              borderRadius: 8,
              color: '#68d391',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🧬 采集样本
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input
              type="number"
              value={huntAmount}
              onChange={(e) => setHuntAmount(Math.max(1, parseInt(e.target.value) || 1))}
              style={{
                width: 60,
                padding: '8px 10px',
                backgroundColor: 'rgba(45, 55, 72, 0.8)',
                border: '1px solid rgba(74, 85, 104, 0.5)',
                borderRadius: 8,
                color: '#e2e8f0',
                fontSize: 12,
                textAlign: 'center'
              }}
            />
            <button
              onClick={() => onHunt(huntAmount)}
              disabled={species.extinct}
              style={{
                padding: '10px 16px',
                backgroundColor: species.extinct ? 'rgba(74, 85, 104, 0.2)' : 'rgba(237, 100, 100, 0.15)',
                border: `1px solid ${species.extinct ? 'rgba(74, 85, 104, 0.3)' : 'rgba(237, 100, 100, 0.4)'}`,
                borderRadius: 8,
                color: species.extinct ? '#718096' : '#fc8181',
                fontSize: 12,
                fontWeight: 600,
                cursor: species.extinct ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s'
              }}
            >
              🎯 捕猎
            </button>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: '10px 16px',
              backgroundColor: 'rgba(74, 85, 104, 0.2)',
              border: '1px solid rgba(74, 85, 104, 0.4)',
              borderRadius: 8,
              color: '#a0aec0',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
