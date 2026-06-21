import React, { useState, useEffect } from 'react';
import type { Biosample, BiosampleAnalysis } from '@space-sandbox/universe-generator';
import type { DiscoveryClient } from '../net/DiscoveryClient';

const statusColors: Record<Biosample['analysisStatus'], string> = {
  pending: '#a0aec0',
  analyzing: '#4299e1',
  complete: '#48bb78',
  failed: '#f56565'
};

const statusLabels: Record<Biosample['analysisStatus'], string> = {
  pending: '待分析',
  analyzing: '分析中',
  complete: '已完成',
  failed: '分析失败'
};

const trophicLevelLabels: Record<string, string> = {
  producer: '生产者',
  primary_consumer: '初级消费者',
  secondary_consumer: '次级消费者',
  apex_predator: '顶级掠食者',
  top_predator: '顶级掠食者',
  decomposer: '分解者'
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

const recommendedActionLabels: Record<string, { label: string; color: string }> = {
  preserve: { label: '保护', color: '#48bb78' },
  study: { label: '研究', color: '#4299e1' },
  harvest: { label: '采集', color: '#ed8936' },
  quarantine: { label: '隔离', color: '#f56565' }
};

interface BiosamplePanelProps {
  client: DiscoveryClient;
  onClose: () => void;
}

export const BiosamplePanel: React.FC<BiosamplePanelProps> = ({ client, onClose }) => {
  const [samples, setSamples] = useState<Biosample[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSample, setSelectedSample] = useState<Biosample | null>(null);

  const loadSamples = async () => {
    try {
      setLoading(true);
      const data = await client.getMyBiosamples();
      setSamples(data);
    } catch (error) {
      console.error('加载生物样本失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSamples();
  }, [client]);

  const handleAnalyze = async (sampleId: string) => {
    try {
      await client.analyzeBiosample(sampleId);
      loadSamples();
    } catch (error) {
      console.error('启动分析失败:', error);
    }
  };

  const renderAnalysisResult = (analysis: BiosampleAnalysis) => {
    const action = recommendedActionLabels[analysis.recommendedAction] || {
      label: analysis.recommendedAction,
      color: '#a0aec0'
    };

    return (
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(74, 85, 104, 0.3)' }}>
        <div style={{ marginBottom: 10 }}>
          <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>双名法</span>
          <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600, fontStyle: 'italic', marginTop: 2 }}>
            {analysis.scientificName}
          </div>
        </div>

        <div style={{ marginBottom: 10 }}>
          <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>营养级</span>
          <div style={{ color: '#63b3ed', fontSize: 13, marginTop: 2 }}>
            {trophicLevelLabels[analysis.trophicLevel] || analysis.trophicLevel}
          </div>
        </div>

        <div style={{ marginBottom: 10 }}>
          <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>适应特征</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
            {analysis.adaptations.map((trait: string, idx: number) => (
              <span
                key={idx}
                style={{
                  padding: '2px 8px',
                  backgroundColor: 'rgba(99, 179, 237, 0.15)',
                  border: '1px solid rgba(99, 179, 237, 0.3)',
                  borderRadius: 4,
                  color: '#63b3ed',
                  fontSize: 10
                }}
              >
                {adaptationLabels[trait] || trait}
              </span>
            ))}
          </div>
        </div>

        {analysis.hasMedicinalValue && (
          <div style={{ marginBottom: 10 }}>
            <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>药用价值</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
              {analysis.medicinalProperties.map((prop: string, idx: number) => (
                <span
                  key={idx}
                  style={{
                    padding: '2px 8px',
                    backgroundColor: 'rgba(159, 122, 234, 0.15)',
                    border: '1px solid rgba(159, 122, 234, 0.3)',
                    borderRadius: 4,
                    color: '#9f7aea',
                    fontSize: 10
                  }}
                >
                  {prop}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
          <span style={{ color: '#718096', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>建议操作</span>
          <div style={{ marginTop: 4 }}>
            <span
              style={{
                padding: '4px 10px',
                backgroundColor: `${action.color}20`,
                border: `1px solid ${action.color}50`,
                borderRadius: 4,
                color: action.color,
                fontSize: 11,
                fontWeight: 600
              }}
            >
              {action.label}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderSampleCard = (sample: Biosample) => {
    const isSelected = selectedSample?.id === sample.id;
    const statusColor = statusColors[sample.analysisStatus];

    return (
      <div
        key={sample.id}
        onClick={() => setSelectedSample(isSelected ? null : sample)}
        style={{
          padding: 14,
          backgroundColor: isSelected ? 'rgba(66, 153, 225, 0.1)' : 'rgba(26, 32, 44, 0.6)',
          border: `1px solid ${isSelected ? 'rgba(66, 153, 225, 0.5)' : 'rgba(74, 85, 104, 0.3)'}`,
          borderRadius: 8,
          cursor: 'pointer',
          marginBottom: 8,
          transition: 'all 0.2s'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>
              {sample.analysis?.speciesName || `样本 #${sample.id.slice(-6)}`}
            </div>
            {sample.analysis?.scientificName && (
              <div style={{ color: '#718096', fontSize: 11, fontStyle: 'italic', marginTop: 2 }}>
                {sample.analysis.scientificName}
              </div>
            )}
          </div>
          <span
            style={{
              padding: '3px 8px',
              backgroundColor: `${statusColor}20`,
              border: `1px solid ${statusColor}50`,
              borderRadius: 4,
              color: statusColor,
              fontSize: 10,
              fontWeight: 600
            }}
          >
            {statusLabels[sample.analysisStatus]}
          </span>
        </div>

        {(sample.analysisStatus === 'analyzing' || sample.analysisStatus === 'pending') && (
          <div style={{ marginBottom: 8 }}>
            <div style={{
              width: '100%',
              height: 4,
              backgroundColor: 'rgba(74, 85, 104, 0.3)',
              borderRadius: 2,
              overflow: 'hidden'
            }}>
              <div
                style={{
                  width: `${sample.analysisProgress}%`,
                  height: '100%',
                  backgroundColor: statusColor,
                  borderRadius: 2,
                  transition: 'width 0.3s ease-out'
                }}
              />
            </div>
            <div style={{ color: '#718096', fontSize: 10, marginTop: 4 }}>
              进度: {sample.analysisProgress.toFixed(0)}%
            </div>
          </div>
        )}

        {sample.analysisStatus === 'pending' && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnalyze(sample.id);
            }}
            style={{
              padding: '6px 14px',
              backgroundColor: 'rgba(66, 153, 225, 0.2)',
              border: '1px solid rgba(66, 153, 225, 0.5)',
              borderRadius: 6,
              color: '#63b3ed',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(66, 153, 225, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(66, 153, 225, 0.2)';
            }}
          >
            开始分析
          </button>
        )}

        {isSelected && sample.analysis && renderAnalysisResult(sample.analysis)}
      </div>
    );
  };

  return (
    <div style={{
      position: 'absolute',
      top: 16,
      right: 16,
      bottom: 100,
      width: 380,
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
          <span style={{ fontSize: 18 }}>🧬</span>
          <span style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 700 }}>生物样本库</span>
          <span style={{
            padding: '2px 8px',
            backgroundColor: 'rgba(72, 187, 120, 0.2)',
            borderRadius: 4,
            color: '#68d391',
            fontSize: 10,
            fontWeight: 600
          }}>
            {samples.length} 个样本
          </span>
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

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: 16
      }}>
        {loading ? (
          <div style={{ color: '#718096', textAlign: 'center', padding: 40 }}>
            加载样本中...
          </div>
        ) : samples.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔬</div>
            <div style={{ color: '#a0aec0', fontSize: 13 }}>暂无采集的生物样本</div>
            <div style={{ color: '#718096', fontSize: 11, marginTop: 6 }}>
              在行星表面探索以采集样本
            </div>
          </div>
        ) : (
          samples.map(renderSampleCard)
        )}
      </div>
    </div>
  );
};
