import React, { useState } from 'react';
import { Eye, Download, Maximize2, Minimize2, RefreshCw, Palette } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface LivePreviewProps {
  resumeData: any;
  selectedTemplate: string;
  onTemplateChange: (templateId: string) => void;
}

export function LivePreview({ resumeData, selectedTemplate, onTemplateChange }: LivePreviewProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  const colorSchemes = {
    emerald: { primary: '#059669', secondary: '#065f46', accent: '#10b981' },
    blue: { primary: '#2563eb', secondary: '#1d4ed8', accent: '#3b82f6' },
    purple: { primary: '#7c3aed', secondary: '#6d28d9', accent: '#8b5cf6' },
    slate: { primary: '#475569', secondary: '#334155', accent: '#64748b' }
  };

  const currentColors = colorSchemes['emerald']; // Default color scheme

  const renderPreviewContent = () => {
    const baseStyles = {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      lineHeight: '1.6',
      color: '#333',
      fontSize: '14px'
    };

    return (
      <div style={{ ...baseStyles, padding: '2rem', maxWidth: '8.5in', margin: '0 auto', background: 'white' }}>
        {/* Header */}
        <div style={{
          background: selectedTemplate === 'modern' 
            ? `linear-gradient(135deg, ${currentColors.primary}, ${currentColors.secondary})`
            : 'transparent',
          color: selectedTemplate === 'modern' ? 'white' : '#333',
          padding: selectedTemplate === 'modern' ? '2rem' : '1rem 0',
          borderRadius: selectedTemplate === 'modern' ? '8px' : '0',
          borderBottom: selectedTemplate !== 'modern' ? `2px solid ${currentColors.primary}` : 'none',
          marginBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: selectedTemplate === 'creative' ? '2.8rem' : '2.2rem',
            fontWeight: selectedTemplate === 'creative' ? '800' : '700',
            marginBottom: '0.5rem',
            color: selectedTemplate === 'modern' ? 'white' : currentColors.primary
          }}>
            {resumeData.personalInfo?.fullName || 'Your Name'}
          </h1>
          
          <div style={{
            opacity: selectedTemplate === 'modern' ? '0.9' : '1',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            color: selectedTemplate === 'modern' ? 'white' : '#666',
            fontSize: '0.95rem'
          }}>
            {resumeData.personalInfo?.email && <span>{resumeData.personalInfo.email}</span>}
            {resumeData.personalInfo?.phone && <span>{resumeData.personalInfo.phone}</span>}
            {resumeData.personalInfo?.location && <span>{resumeData.personalInfo.location}</span>}
            {resumeData.personalInfo?.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
          </div>
        </div>

        {/* Professional Summary */}
        {resumeData.personalInfo?.summary && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              color: currentColors.primary,
              fontSize: '1.3rem',
              fontWeight: '600',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: selectedTemplate === 'creative' ? 'none' : `2px solid ${currentColors.accent}`,
              position: 'relative'
            }}>
              Professional Summary
              {selectedTemplate === 'creative' && (
                <div style={{
                  position: 'absolute',
                  bottom: '-5px',
                  left: '0',
                  width: '50px',
                  height: '3px',
                  background: currentColors.accent,
                  borderRadius: '2px'
                }} />
              )}
            </h2>
            <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
              {resumeData.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience && resumeData.experience.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              color: currentColors.primary,
              fontSize: '1.3rem',
              fontWeight: '600',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: selectedTemplate === 'creative' ? 'none' : `2px solid ${currentColors.accent}`,
              position: 'relative'
            }}>
              Professional Experience
              {selectedTemplate === 'creative' && (
                <div style={{
                  position: 'absolute',
                  bottom: '-5px',
                  left: '0',
                  width: '50px',
                  height: '3px',
                  background: currentColors.accent,
                  borderRadius: '2px'
                }} />
              )}
            </h2>
            
            {resumeData.experience.map((exp, index) => (
              <div key={index} style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontWeight: '600', color: '#1f2937', fontSize: '1.1rem', marginBottom: '0.3rem' }}>
                  {exp.position || 'Position Title'}
                </h3>
                <p style={{ color: '#6b7280', fontStyle: 'italic', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                  {exp.company || 'Company'} | {exp.startDate || 'Start'} - {exp.isCurrentRole ? 'Present' : exp.endDate || 'End'}
                </p>
                {exp.location && (
                  <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {exp.location}
                  </p>
                )}
                {exp.description && (
                  <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
                    {exp.description}
                  </p>
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div>
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} style={{
                        marginLeft: '1rem',
                        marginBottom: '0.3rem',
                        position: 'relative',
                        color: '#4b5563'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '-1rem',
                          color: currentColors.primary,
                          fontWeight: 'bold'
                        }}>•</span>
                        {achievement}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {resumeData.education && resumeData.education.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              color: currentColors.primary,
              fontSize: '1.3rem',
              fontWeight: '600',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: selectedTemplate === 'creative' ? 'none' : `2px solid ${currentColors.accent}`,
              position: 'relative'
            }}>
              Education
              {selectedTemplate === 'creative' && (
                <div style={{
                  position: 'absolute',
                  bottom: '-5px',
                  left: '0',
                  width: '50px',
                  height: '3px',
                  background: currentColors.accent,
                  borderRadius: '2px'
                }} />
              )}
            </h2>
            
            {resumeData.education.map((edu, index) => (
              <div key={index} style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontWeight: '600', color: '#1f2937', fontSize: '1.1rem', marginBottom: '0.3rem' }}>
                  {edu.degree || 'Degree'} {edu.field && `in ${edu.field}`}
                </h3>
                <p style={{ color: '#6b7280', fontStyle: 'italic', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                  {edu.institution || 'Institution'} | {edu.startDate || 'Start'} - {edu.isCurrentStudy ? 'Present' : edu.endDate || 'End'}
                </p>
                {edu.location && (
                  <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {edu.location}
                  </p>
                )}
                {edu.gpa && (
                  <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
                    GPA: {edu.gpa}
                  </p>
                )}
                {edu.honors && edu.honors.length > 0 && (
                  <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
                    Honors: {edu.honors.join(', ')}
                  </p>
                )}
                {edu.coursework && edu.coursework.length > 0 && (
                  <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
                    Relevant Coursework: {edu.coursework.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {resumeData.skills && (resumeData.skills.technical?.length > 0 || resumeData.skills.soft?.length > 0) && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              color: currentColors.primary,
              fontSize: '1.3rem',
              fontWeight: '600',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: selectedTemplate === 'creative' ? 'none' : `2px solid ${currentColors.accent}`,
              position: 'relative'
            }}>
              Skills & Expertise
              {selectedTemplate === 'creative' && (
                <div style={{
                  position: 'absolute',
                  bottom: '-5px',
                  left: '0',
                  width: '50px',
                  height: '3px',
                  background: currentColors.accent,
                  borderRadius: '2px'
                }} />
              )}
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {resumeData.skills.technical && resumeData.skills.technical.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ color: currentColors.secondary, marginBottom: '0.5rem', fontSize: '1rem' }}>
                    Technical Skills
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {resumeData.skills.technical.map((skill, index) => (
                      <span
                        key={index}
                        style={{
                          background: `linear-gradient(135deg, ${currentColors.primary}15, ${currentColors.accent}15)`,
                          color: currentColors.primary,
                          padding: '0.2rem 0.7rem',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                          border: `1px solid ${currentColors.primary}30`
                        }}
                      >
                        {skill.name || skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {resumeData.skills.soft && resumeData.skills.soft.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ color: currentColors.secondary, marginBottom: '0.5rem', fontSize: '1rem' }}>
                    Core Competencies
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {resumeData.skills.soft.map((skill, index) => (
                      <span
                        key={index}
                        style={{
                          background: `linear-gradient(135deg, ${currentColors.primary}15, ${currentColors.accent}15)`,
                          color: currentColors.primary,
                          padding: '0.2rem 0.7rem',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                          border: `1px solid ${currentColors.primary}30`
                        }}
                      >
                        {skill.name || skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {resumeData.skills.languages && resumeData.skills.languages.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ color: currentColors.secondary, marginBottom: '0.5rem', fontSize: '1rem' }}>
                    Languages
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {resumeData.skills.languages.map((lang, index) => (
                      <span
                        key={index}
                        style={{
                          background: `linear-gradient(135deg, ${currentColors.primary}15, ${currentColors.accent}15)`,
                          color: currentColors.primary,
                          padding: '0.2rem 0.7rem',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                          border: `1px solid ${currentColors.primary}30`
                        }}
                      >
                        {lang.name} ({lang.level})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Certifications */}
        {resumeData.skills?.certifications && resumeData.skills.certifications.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              color: currentColors.primary,
              fontSize: '1.3rem',
              fontWeight: '600',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: selectedTemplate === 'creative' ? 'none' : `2px solid ${currentColors.accent}`,
              position: 'relative'
            }}>
              Certifications
              {selectedTemplate === 'creative' && (
                <div style={{
                  position: 'absolute',
                  bottom: '-5px',
                  left: '0',
                  width: '50px',
                  height: '3px',
                  background: currentColors.accent,
                  borderRadius: '2px'
                }} />
              )}
            </h2>
            
            {resumeData.skills.certifications.map((cert, index) => (
              <div key={index} style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: '600', color: '#1f2937', fontSize: '1rem', marginBottom: '0.3rem' }}>
                  {cert.name}
                </h3>
                <p style={{ color: '#6b7280', fontStyle: 'italic', fontSize: '0.9rem' }}>
                  {cert.issuer} | {cert.date}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-white' : 'h-full'} flex flex-col`}>
      {/* Preview Header */}
      <div className="p-4 border-b border-slate-200 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-slate-600" />
            <span className="text-slate-800">Live Preview</span>
            <Badge variant="outline" className="text-xs capitalize">
              {selectedTemplate} Template
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                className="h-8 w-8 rounded-lg p-0"
              >
                -
              </Button>
              <span className="text-xs text-slate-600 w-12 text-center">{zoomLevel}%</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
                className="h-8 w-8 rounded-lg p-0"
              >
                +
              </Button>
            </div>
            
            {/* Reset Zoom */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setZoomLevel(100)}
              className="h-8 px-3 rounded-lg"
            >
              <RefreshCw className="w-3 h-3" />
            </Button>
            
            {/* Fullscreen Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="h-8 w-8 rounded-lg p-0"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-auto bg-slate-100 p-4">
        <div
          className="mx-auto bg-white shadow-lg"
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            minHeight: '11in',
            width: '8.5in',
            transition: 'transform 0.2s ease-in-out'
          }}
        >
          {renderPreviewContent()}
        </div>
      </div>

      {/* Preview Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <div className="flex items-center gap-4">
            <span>Page 1 of 1</span>
            <span>•</span>
            <span>US Letter (8.5" × 11")</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}