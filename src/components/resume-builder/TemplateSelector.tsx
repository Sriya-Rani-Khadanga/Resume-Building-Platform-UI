import React, { useState } from 'react';
import { Download, Eye, Palette, FileText, Settings, Sparkles, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface TemplateData {
  id: string;
  name: string;
  category: string;
  description: string;
  preview: string;
  features: string[];
  suitable: string[];
  colors: string[];
}

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
  resumeData: any;
}

export function TemplateSelector({ selectedTemplate, onTemplateSelect, resumeData }: TemplateSelectorProps) {
  const [downloadFormat, setDownloadFormat] = useState('pdf');
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedColor, setSelectedColor] = useState('emerald');

  const templates: TemplateData[] = [
    {
      id: 'modern',
      name: 'Modern Professional',
      category: 'Professional',
      description: 'Clean, contemporary design with sidebar layout and gradient accents',
      preview: 'modern-preview',
      features: ['ATS-Optimized', 'Sidebar Layout', 'Skills Visualization', 'Modern Typography'],
      suitable: ['Tech Professionals', 'Designers', 'Product Managers', 'Marketing'],
      colors: ['emerald', 'blue', 'purple', 'slate']
    },
    {
      id: 'executive',
      name: 'Executive Elite',
      category: 'Executive',
      description: 'Two-column sophisticated design with emphasis on achievements',
      preview: 'executive-preview',
      features: ['Executive Summary Focus', 'Achievement Highlights', 'Two-Column Layout', 'Traditional Style'],
      suitable: ['C-Level Executives', 'Senior Managers', 'Directors', 'Consultants'],
      colors: ['slate', 'blue', 'indigo', 'gray']
    },
    {
      id: 'creative',
      name: 'Creative Portfolio',
      category: 'Creative',
      description: 'Asymmetric design with visual elements and creative color blocks',
      preview: 'creative-preview',
      features: ['Visual Elements', 'Asymmetric Layout', 'Creative Blocks', 'Bold Typography'],
      suitable: ['Designers', 'Artists', 'Content Creators', 'Marketing Creatives'],
      colors: ['orange', 'pink', 'purple', 'teal']
    },
    {
      id: 'minimal',
      name: 'Minimal Elegance',
      category: 'Minimal',
      description: 'Single-column minimalist design focusing purely on content',
      preview: 'minimal-preview',
      features: ['Minimal Design', 'Single Column', 'Typography Focus', 'Clean Lines'],
      suitable: ['Academics', 'Researchers', 'Legal Professionals', 'Healthcare'],
      colors: ['slate', 'gray', 'blue', 'green']
    },
    {
      id: 'technical',
      name: 'Technical Expert',
      category: 'Technical',
      description: 'Grid-based layout with technical sections and code-style formatting',
      preview: 'technical-preview',
      features: ['Grid Layout', 'Technical Skills Matrix', 'Project Cards', 'Code Aesthetic'],
      suitable: ['Software Engineers', 'Data Scientists', 'DevOps', 'System Architects'],
      colors: ['blue', 'emerald', 'slate', 'indigo']
    },
    {
      id: 'graduate',
      name: 'Fresh Graduate',
      category: 'Entry Level',
      description: 'Education-first layout with project showcase and skills emphasis',
      preview: 'graduate-preview',
      features: ['Education First', 'Project Gallery', 'Skills Cloud', 'Fresh Design'],
      suitable: ['Recent Graduates', 'Entry Level', 'Interns', 'Career Changers'],
      colors: ['emerald', 'blue', 'purple', 'orange']
    }
  ];

  const colorSchemes = {
    emerald: { primary: '#059669', secondary: '#065f46', accent: '#10b981' },
    blue: { primary: '#2563eb', secondary: '#1d4ed8', accent: '#3b82f6' },
    purple: { primary: '#7c3aed', secondary: '#6d28d9', accent: '#8b5cf6' },
    slate: { primary: '#475569', secondary: '#334155', accent: '#64748b' },
    orange: { primary: '#ea580c', secondary: '#c2410c', accent: '#f97316' },
    pink: { primary: '#db2777', secondary: '#be185d', accent: '#ec4899' },
    indigo: { primary: '#4f46e5', secondary: '#4338ca', accent: '#6366f1' },
    teal: { primary: '#0d9488', secondary: '#0f766e', accent: '#14b8a6' },
    gray: { primary: '#6b7280', secondary: '#4b5563', accent: '#9ca3af' },
    green: { primary: '#16a34a', secondary: '#15803d', accent: '#22c55e' }
  };

  const generateResume = async () => {
    setIsDownloading(true);
    
    try {
      const template = templates.find(t => t.id === selectedTemplate);
      const colors = colorSchemes[selectedColor];
      
      // Enhanced HTML generation with selected template styling
      const resumeHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Resume - ${resumeData.personalInfo.fullName || 'Professional'}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              line-height: 1.6; 
              color: #333; 
              background: white;
              font-size: 14px;
            }
            .resume-container { 
              max-width: 8.5in; 
              margin: 0 auto; 
              background: white; 
              min-height: 11in;
              padding: 0.75in;
            }
            
            /* Modern Template Styling - Sidebar Layout */
            ${selectedTemplate === 'modern' ? `
              .resume-container { display: flex; gap: 0; padding: 0; }
              .sidebar { 
                width: 35%; 
                background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary}); 
                color: white; 
                padding: 2rem 1.5rem;
                min-height: 11in;
              }
              .content { flex: 1; padding: 2rem 1.5rem; background: white; }
              .name { font-size: 2.2rem; font-weight: 700; margin-bottom: 0.5rem; }
              .contact { opacity: 0.9; font-size: 0.9rem; line-height: 1.8; }
              .contact div { margin-bottom: 0.3rem; }
              .sidebar .section-title { 
                color: white; 
                font-size: 1.1rem; 
                font-weight: 600; 
                margin: 2rem 0 1rem 0;
                text-transform: uppercase;
                letter-spacing: 1px;
                border-bottom: 2px solid rgba(255,255,255,0.3);
                padding-bottom: 0.5rem;
              }
              .content .section-title { 
                color: ${colors.primary}; 
                font-size: 1.3rem; 
                font-weight: 600; 
                margin: 2rem 0 1rem 0;
                padding-bottom: 0.5rem;
                border-bottom: 2px solid ${colors.accent};
              }
              .sidebar .skills-list { margin-top: 0.5rem; }
              .sidebar .skill-tag { 
                background: rgba(255,255,255,0.2); 
                color: white; 
                margin-bottom: 0.5rem;
                display: inline-block;
                margin-right: 0.5rem;
              }
            ` : ''}
            
            /* Executive Template Styling - Two Column Layout */
            ${selectedTemplate === 'executive' ? `
              .resume-container { padding: 0.5in; }
              .header { 
                text-align: center;
                border-bottom: 3px solid ${colors.primary}; 
                padding-bottom: 1.5rem; 
                margin-bottom: 2rem; 
              }
              .name { font-size: 2.5rem; font-weight: 700; color: ${colors.primary}; margin-bottom: 0.5rem; }
              .contact { 
                color: #666; 
                font-size: 0.95rem; 
                display: flex; 
                justify-content: center; 
                flex-wrap: wrap; 
                gap: 2rem;
              }
              .executive-body { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
              .section-title { 
                color: ${colors.primary}; 
                font-size: 1.2rem; 
                font-weight: 600; 
                margin: 2rem 0 1rem 0;
                text-transform: uppercase;
                letter-spacing: 1px;
                border-bottom: 2px solid ${colors.primary};
                padding-bottom: 0.5rem;
              }
              .achievement-box {
                background: linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10);
                border-left: 4px solid ${colors.primary};
                padding: 1rem;
                margin: 1rem 0;
                border-radius: 4px;
              }
            ` : ''}
            
            /* Creative Template Styling - Asymmetric Layout */
            ${selectedTemplate === 'creative' ? `
              .resume-container { padding: 0; background: white; }
              .creative-header { 
                background: linear-gradient(45deg, ${colors.primary}, ${colors.accent}); 
                color: white; 
                padding: 3rem 2rem;
                clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%);
                margin-bottom: 2rem;
                position: relative;
              }
              .creative-header::before {
                content: '';
                position: absolute;
                top: -50%;
                right: -50%;
                width: 100%;
                height: 100%;
                background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
              }
              .name { font-size: 3rem; font-weight: 800; margin-bottom: 0.5rem; position: relative; z-index: 1; }
              .creative-body { 
                display: grid; 
                grid-template-columns: 2fr 1fr; 
                gap: 2rem; 
                padding: 0 2rem;
              }
              .section-title { 
                color: ${colors.primary}; 
                font-size: 1.4rem; 
                font-weight: 700; 
                margin: 2rem 0 1rem 0;
                position: relative;
              }
              .section-title::after {
                content: '';
                position: absolute;
                bottom: -5px;
                left: 0;
                width: 50px;
                height: 3px;
                background: ${colors.accent};
                border-radius: 2px;
              }
              .creative-block {
                background: linear-gradient(135deg, ${colors.accent}20, ${colors.primary}10);
                border-radius: 15px;
                padding: 1.5rem;
                margin: 1rem 0;
                border: 2px solid ${colors.accent}30;
              }
            ` : ''}
            
            /* Minimal Template Styling - Single Column */
            ${selectedTemplate === 'minimal' ? `
              .resume-container { max-width: 7in; padding: 1in 0.75in; }
              .header { 
                border-bottom: 1px solid ${colors.primary}; 
                padding-bottom: 1rem; 
                margin-bottom: 3rem; 
                text-align: center;
              }
              .name { 
                font-size: 2.5rem; 
                font-weight: 300; 
                color: ${colors.primary}; 
                margin-bottom: 0.5rem; 
                letter-spacing: 2px;
              }
              .contact { 
                color: #666; 
                font-size: 0.9rem;
                display: flex;
                justify-content: center;
                gap: 2rem;
                flex-wrap: wrap;
              }
              .section-title { 
                color: ${colors.primary}; 
                font-size: 1.1rem; 
                font-weight: 600; 
                margin: 3rem 0 1.5rem 0;
                text-transform: uppercase;
                letter-spacing: 2px;
                border-bottom: 1px solid ${colors.primary};
                padding-bottom: 0.5rem;
              }
              .minimal-section { margin-bottom: 2.5rem; }
            ` : ''}
            
            /* Technical Template Styling - Grid Layout */
            ${selectedTemplate === 'technical' ? `
              .resume-container { 
                background: #1a1a1a; 
                color: #e5e5e5; 
                padding: 0.5in;
                font-family: 'Courier New', monospace;
              }
              .tech-header { 
                background: linear-gradient(90deg, ${colors.primary}, ${colors.accent}); 
                color: white; 
                padding: 2rem; 
                border-radius: 8px;
                margin-bottom: 2rem;
                border: 2px solid ${colors.primary}40;
              }
              .name { 
                font-size: 2.2rem; 
                font-weight: 700; 
                margin-bottom: 0.5rem;
                font-family: 'Courier New', monospace;
              }
              .contact { 
                opacity: 0.9; 
                font-size: 0.9rem;
                font-family: 'Courier New', monospace;
              }
              .tech-grid { 
                display: grid; 
                grid-template-columns: 1fr 1fr; 
                gap: 2rem; 
              }
              .section-title { 
                color: ${colors.accent}; 
                font-size: 1.2rem; 
                font-weight: 600; 
                margin: 2rem 0 1rem 0;
                padding: 0.5rem 1rem;
                background: #2a2a2a;
                border-left: 4px solid ${colors.primary};
                font-family: 'Courier New', monospace;
              }
              .tech-card {
                background: #2a2a2a;
                border: 1px solid ${colors.primary}40;
                border-radius: 8px;
                padding: 1rem;
                margin: 1rem 0;
              }
            ` : ''}
            
            /* Graduate Template Styling - Education First */
            ${selectedTemplate === 'graduate' ? `
              .resume-container { 
                background: linear-gradient(to bottom, #f8fafc, #e2e8f0); 
                padding: 0.75in;
              }
              .grad-header { 
                background: linear-gradient(135deg, ${colors.primary}, ${colors.accent}); 
                color: white; 
                padding: 2.5rem; 
                border-radius: 20px;
                margin-bottom: 2rem;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
              }
              .name { 
                font-size: 2.4rem; 
                font-weight: 700; 
                margin-bottom: 0.5rem;
              }
              .contact { 
                opacity: 0.9; 
                font-size: 1rem;
                display: flex;
                justify-content: center;
                gap: 1.5rem;
                flex-wrap: wrap;
              }
              .grad-body { 
                display: grid; 
                grid-template-columns: 1.5fr 1fr; 
                gap: 2rem; 
              }
              .section-title { 
                color: ${colors.primary}; 
                font-size: 1.3rem; 
                font-weight: 600; 
                margin: 2rem 0 1rem 0;
                padding: 0.75rem 1.5rem;
                background: white;
                border-radius: 15px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                border-left: 5px solid ${colors.accent};
              }
              .grad-card {
                background: white;
                border-radius: 15px;
                padding: 1.5rem;
                margin: 1rem 0;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                border: 1px solid #e2e8f0;
              }
            ` : ''}
            
            .section { margin-bottom: 1.5rem; }
            .item { margin-bottom: 1rem; }
            .item-title { font-weight: 600; color: #1f2937; font-size: 1rem; }
            .item-subtitle { color: #6b7280; font-style: italic; margin-bottom: 0.3rem; font-size: 0.9rem; }
            .item-description { color: #4b5563; margin-bottom: 0.5rem; }
            .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
            .skill-category { margin-bottom: 1rem; }
            .skill-category h4 { color: ${colors.secondary}; margin-bottom: 0.5rem; font-size: 1rem; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 0.3rem; }
            .skill-tag { 
              background: linear-gradient(135deg, ${colors.primary}15, ${colors.accent}15); 
              color: ${colors.primary}; 
              padding: 0.2rem 0.7rem; 
              border-radius: 12px; 
              font-size: 0.85rem; 
              border: 1px solid ${colors.primary}30;
            }
            .achievement { 
              margin-left: 1rem; 
              margin-bottom: 0.3rem; 
              position: relative;
            }
            .achievement::before {
              content: '•';
              color: ${colors.primary};
              position: absolute;
              left: -1rem;
              font-weight: bold;
            }
            
            /* Print-specific styles */
            @media print {
              body { font-size: 12px; }
              .resume-container { padding: 0.5in; }
              .header { break-inside: avoid; }
              .section { break-inside: avoid-page; }
            }
          </style>
        </head>
        <body>
          <div class="resume-container">
            ${selectedTemplate === 'modern' ? `
              <div class="sidebar">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<div>${resumeData.personalInfo.email}</div>` : ''}
                  ${resumeData.personalInfo.phone ? `<div>${resumeData.personalInfo.phone}</div>` : ''}
                  ${resumeData.personalInfo.location ? `<div>${resumeData.personalInfo.location}</div>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<div>${resumeData.personalInfo.linkedin}</div>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<div>${resumeData.personalInfo.portfolio}</div>` : ''}
                </div>
                
                ${resumeData.skills && (resumeData.skills.technical?.length > 0 || resumeData.skills.soft?.length > 0) ? `
                <div class="section-title">Skills</div>
                ${resumeData.skills.technical && resumeData.skills.technical.length > 0 ? `
                  <div class="skill-category">
                    <h4>Technical</h4>
                    <div class="skills-list">
                      ${resumeData.skills.technical.map(skill => `<span class="skill-tag">${skill.name || skill}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                ${resumeData.skills.soft && resumeData.skills.soft.length > 0 ? `
                  <div class="skill-category">
                    <h4>Core Competencies</h4>
                    <div class="skills-list">
                      ${resumeData.skills.soft.map(skill => `<span class="skill-tag">${skill.name || skill}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                ` : ''}
              </div>
              <div class="content">
            ` : selectedTemplate === 'executive' ? `
              <div class="header">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ''}
                  ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ''}
                  ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<span>${resumeData.personalInfo.portfolio}</span>` : ''}
                </div>
              </div>
              <div class="executive-body">
                <div class="main-column">
            ` : selectedTemplate === 'creative' ? `
              <div class="creative-header">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ''}
                  ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ''}
                  ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<span>${resumeData.personalInfo.portfolio}</span>` : ''}
                </div>
              </div>
              <div class="creative-body">
                <div class="main-column">
            ` : selectedTemplate === 'technical' ? `
              <div class="tech-header">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ''}
                  ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ''}
                  ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<span>${resumeData.personalInfo.portfolio}</span>` : ''}
                </div>
              </div>
              <div class="tech-grid">
                <div class="main-column">
            ` : selectedTemplate === 'graduate' ? `
              <div class="grad-header">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ''}
                  ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ''}
                  ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<span>${resumeData.personalInfo.portfolio}</span>` : ''}
                </div>
              </div>
              <div class="grad-body">
                <div class="main-column">
            ` : `
              <div class="header">
                <div class="name">${resumeData.personalInfo.fullName || 'Your Name'}</div>
                <div class="contact">
                  ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ''}
                  ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ''}
                  ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ''}
                  ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ''}
                  ${resumeData.personalInfo.portfolio ? `<span>${resumeData.personalInfo.portfolio}</span>` : ''}
                </div>
              </div>
            `}
            
            ${resumeData.personalInfo.summary && selectedTemplate !== 'modern' ? `
            <div class="${selectedTemplate === 'graduate' ? 'grad-card' : selectedTemplate === 'technical' ? 'tech-card' : selectedTemplate === 'creative' ? 'creative-block' : selectedTemplate === 'minimal' ? 'minimal-section' : 'section'}${selectedTemplate === 'executive' ? ' achievement-box' : ''}">
              <div class="section-title">Professional Summary</div>
              <div class="item-description">${resumeData.personalInfo.summary}</div>
            </div>
            ` : ''}
            
            ${resumeData.experience && resumeData.experience.length > 0 ? `
            <div class="${selectedTemplate === 'graduate' ? 'grad-card' : selectedTemplate === 'technical' ? 'tech-card' : selectedTemplate === 'creative' ? 'creative-block' : selectedTemplate === 'minimal' ? 'minimal-section' : 'section'}${selectedTemplate === 'executive' ? ' achievement-box' : ''}">
              <div class="section-title">Professional Experience</div>
              ${resumeData.experience.map(exp => `
                <div class="item">
                  <div class="item-title">${exp.position || 'Position'}</div>
                  <div class="item-subtitle">${exp.company || 'Company'} | ${exp.startDate || 'Start'} - ${exp.isCurrentRole ? 'Present' : exp.endDate || 'End'}</div>
                  ${exp.location ? `<div class="item-subtitle">${exp.location}</div>` : ''}
                  ${exp.description ? `<div class="item-description">${exp.description}</div>` : ''}
                  ${exp.achievements && exp.achievements.length > 0 ? `
                    <div>
                      ${exp.achievements.map(achievement => `<div class="achievement">${achievement}</div>`).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            ` : ''}
            
            ${resumeData.education && resumeData.education.length > 0 && !['executive', 'graduate'].includes(selectedTemplate) ? `
            <div class="${selectedTemplate === 'technical' ? 'tech-card' : selectedTemplate === 'creative' ? 'creative-block' : selectedTemplate === 'minimal' ? 'minimal-section' : 'section'}">
              <div class="section-title">Education</div>
              ${resumeData.education.map(edu => `
                <div class="item">
                  <div class="item-title">${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}</div>
                  <div class="item-subtitle">${edu.institution || 'Institution'} | ${edu.startDate || ''} - ${edu.isCurrentStudy ? 'Present' : edu.endDate || ''}</div>
                  ${edu.location ? `<div class="item-subtitle">${edu.location}</div>` : ''}
                  ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ''}
                  ${edu.honors && edu.honors.length > 0 ? `
                    <div class="item-description">Honors: ${edu.honors.join(', ')}</div>
                  ` : ''}
                  ${edu.coursework && edu.coursework.length > 0 ? `
                    <div class="item-description">Relevant Coursework: ${edu.coursework.join(', ')}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            ` : ''}
            
            ${resumeData.skills && (resumeData.skills.technical?.length > 0 || resumeData.skills.soft?.length > 0) && !['modern', 'creative', 'technical'].includes(selectedTemplate) ? `
            <div class="${selectedTemplate === 'graduate' ? 'grad-card' : selectedTemplate === 'minimal' ? 'minimal-section' : 'section'}${selectedTemplate === 'executive' ? ' achievement-box' : ''}">
              <div class="section-title">Skills & Expertise</div>
              <div class="skills-grid">
                ${resumeData.skills.technical && resumeData.skills.technical.length > 0 ? `
                  <div class="skill-category">
                    <h4>Technical Skills</h4>
                    <div class="skills-list">
                      ${resumeData.skills.technical.map(skill => `<span class="skill-tag">${skill.name || skill}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                ${resumeData.skills.soft && resumeData.skills.soft.length > 0 ? `
                  <div class="skill-category">
                    <h4>Core Competencies</h4>
                    <div class="skills-list">
                      ${resumeData.skills.soft.map(skill => `<span class="skill-tag">${skill.name || skill}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                ${resumeData.skills.languages && resumeData.skills.languages.length > 0 ? `
                  <div class="skill-category">
                    <h4>Languages</h4>
                    <div class="skills-list">
                      ${resumeData.skills.languages.map(lang => `<span class="skill-tag">${lang.name} (${lang.level})</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
            ` : ''}
            
            ${resumeData.skills?.certifications && resumeData.skills.certifications.length > 0 ? `
            <div class="${selectedTemplate === 'graduate' ? 'grad-card' : selectedTemplate === 'technical' ? 'tech-card' : selectedTemplate === 'creative' ? 'creative-block' : selectedTemplate === 'minimal' ? 'minimal-section' : 'section'}${selectedTemplate === 'executive' ? ' achievement-box' : ''}">
              <div class="section-title">Certifications</div>
              ${resumeData.skills.certifications.map(cert => `
                <div class="item">
                  <div class="item-title">${cert.name}</div>
                  <div class="item-subtitle">${cert.issuer} | ${cert.date}</div>
                </div>
              `).join('')}
            </div>
            ` : ''}
            
            ${/* Close the layout-specific containers */ ''}
            ${selectedTemplate === 'modern' ? `
                </div> <!-- Close content -->
              </div> <!-- Close sidebar -->
            ` : selectedTemplate === 'executive' ? `
                </div> <!-- Close main-column -->
                <div class="side-column">
                  ${resumeData.education && resumeData.education.length > 0 ? `
                  <div class="section">
                    <div class="section-title">Education</div>
                    ${resumeData.education.map(edu => `
                      <div class="achievement-box">
                        <div class="item-title">${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}</div>
                        <div class="item-subtitle">${edu.institution || 'Institution'}</div>
                        ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ''}
                      </div>
                    `).join('')}
                  </div>
                  ` : ''}
                </div>
              </div> <!-- Close executive-body -->
            ` : selectedTemplate === 'creative' ? `
                </div> <!-- Close main-column -->
                <div class="side-column">
                  ${resumeData.skills && (resumeData.skills.technical?.length > 0 || resumeData.skills.soft?.length > 0) ? `
                  <div class="creative-block">
                    <div class="section-title">Skills</div>
                    ${resumeData.skills.technical && resumeData.skills.technical.length > 0 ? `
                      <div class="skill-category">
                        <h4>Technical</h4>
                        <div class="skills-list">
                          ${resumeData.skills.technical.map(skill => `<span class="skill-tag">${skill.name || skill}</span>`).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                  ` : ''}
                </div>
              </div> <!-- Close creative-body -->
            ` : selectedTemplate === 'technical' ? `
                </div> <!-- Close main-column -->
                <div class="side-column">
                  <div class="tech-card">
                    <div class="section-title">Tech Stack</div>
                    ${resumeData.skills?.technical ? resumeData.skills.technical.map(skill => `<div class="skill-tag">${skill.name || skill}</div>`).join('') : ''}
                  </div>
                </div>
              </div> <!-- Close tech-grid -->
            ` : selectedTemplate === 'graduate' ? `
                </div> <!-- Close main-column -->
                <div class="side-column">
                  ${resumeData.education && resumeData.education.length > 0 ? `
                  <div class="grad-card">
                    <div class="section-title">Education</div>
                    ${resumeData.education.map(edu => `
                      <div class="item">
                        <div class="item-title">${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}</div>
                        <div class="item-subtitle">${edu.institution || 'Institution'}</div>
                        ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ''}
                      </div>
                    `).join('')}
                  </div>
                  ` : ''}
                </div>
              </div> <!-- Close grad-body -->
            ` : ''}
          </div>
        </body>
        </html>
      `;

      // Create and download the file
      const blob = new Blob([resumeHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Resume_${resumeData.personalInfo.fullName?.replace(/\s+/g, '_') || 'Professional'}_${template?.name.replace(/\s+/g, '_')}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Also trigger print dialog for PDF
      if (downloadFormat === 'pdf') {
        setTimeout(() => {
          const printWindow = window.open('', '_blank');
          if (printWindow) {
            printWindow.document.write(resumeHTML);
            printWindow.document.close();
            printWindow.focus();
            setTimeout(() => {
              printWindow.print();
            }, 500);
          }
        }, 1000);
      }

    } catch (error) {
      console.error('Error generating resume:', error);
      alert('There was an error generating your resume. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const selectedTemplateData = templates.find(t => t.id === selectedTemplate);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl text-slate-800 mb-2">Choose Template & Export</h3>
        <p className="text-slate-600">Select a professional template and customize your resume</p>
      </div>

      <Tabs defaultValue="templates">
        <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-lg rounded-2xl p-2">
          <TabsTrigger value="templates" className="rounded-xl">
            <FileText className="w-4 h-4 mr-2" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="customize" className="rounded-xl">
            <Palette className="w-4 h-4 mr-2" />
            Customize
          </TabsTrigger>
          <TabsTrigger value="export" className="rounded-xl">
            <Download className="w-4 h-4 mr-2" />
            Export
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card
                key={template.id}
                className={`p-6 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedTemplate === template.id
                    ? 'ring-2 ring-emerald-500 bg-emerald-50 border-emerald-200'
                    : 'bg-white/80 backdrop-blur-lg border-white/50 hover:bg-white'
                }`}
                onClick={() => onTemplateSelect(template.id)}
              >
                <div className="relative mb-4">
                  <div className="aspect-[3/4] bg-white rounded-xl overflow-hidden border-2 border-slate-200 shadow-sm">
                    {/* Template-specific previews */}
                    {template.id === 'modern' && (
                      <div className="h-full flex">
                        <div className="w-1/3 bg-gradient-to-b from-emerald-500 to-emerald-600 p-2">
                          <div className="w-full h-4 bg-white/30 rounded mb-1"></div>
                          <div className="w-2/3 h-2 bg-white/30 rounded mb-2"></div>
                          <div className="space-y-1">
                            <div className="w-full h-1.5 bg-white/20 rounded"></div>
                            <div className="w-4/5 h-1.5 bg-white/20 rounded"></div>
                            <div className="w-3/4 h-1.5 bg-white/20 rounded"></div>
                          </div>
                        </div>
                        <div className="flex-1 p-2 bg-gray-50">
                          <div className="w-full h-3 bg-gray-300 rounded mb-2"></div>
                          <div className="space-y-1">
                            <div className="w-full h-1 bg-gray-200 rounded"></div>
                            <div className="w-5/6 h-1 bg-gray-200 rounded"></div>
                            <div className="w-4/5 h-1 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.id === 'executive' && (
                      <div className="h-full p-2 bg-slate-50">
                        <div className="w-full h-4 bg-slate-700 mb-2"></div>
                        <div className="grid grid-cols-2 gap-2 h-full">
                          <div className="space-y-1">
                            <div className="w-full h-2 bg-slate-300 rounded"></div>
                            <div className="w-4/5 h-1 bg-slate-200 rounded"></div>
                            <div className="w-full h-1 bg-slate-200 rounded"></div>
                            <div className="w-3/4 h-1 bg-slate-200 rounded"></div>
                          </div>
                          <div className="space-y-1">
                            <div className="w-full h-2 bg-slate-300 rounded"></div>
                            <div className="w-full h-1 bg-slate-200 rounded"></div>
                            <div className="w-5/6 h-1 bg-slate-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.id === 'creative' && (
                      <div className="h-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2/3 h-1/3 bg-gradient-to-br from-purple-400 to-pink-500 p-2">
                          <div className="w-3/4 h-3 bg-white/80 rounded mb-1"></div>
                          <div className="w-1/2 h-1.5 bg-white/60 rounded"></div>
                        </div>
                        <div className="absolute top-1/3 right-0 w-1/2 h-2/3 bg-orange-100 p-2">
                          <div className="space-y-1">
                            <div className="w-full h-1.5 bg-orange-300 rounded"></div>
                            <div className="w-4/5 h-1 bg-orange-200 rounded"></div>
                            <div className="w-full h-1 bg-orange-200 rounded"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-white p-2">
                          <div className="grid grid-cols-3 gap-1">
                            <div className="h-2 bg-purple-200 rounded"></div>
                            <div className="h-2 bg-pink-200 rounded"></div>
                            <div className="h-2 bg-orange-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.id === 'minimal' && (
                      <div className="h-full p-3 bg-white">
                        <div className="w-2/3 h-3 bg-gray-800 mb-3"></div>
                        <div className="space-y-2">
                          <div className="w-full h-1.5 bg-gray-300 rounded"></div>
                          <div className="w-5/6 h-1 bg-gray-200 rounded"></div>
                          <div className="w-full h-1 bg-gray-200 rounded"></div>
                          <div className="w-4/5 h-1 bg-gray-200 rounded"></div>
                          <div className="mt-3 border-t border-gray-200 pt-2">
                            <div className="w-1/2 h-1.5 bg-gray-400 rounded mb-1"></div>
                            <div className="w-full h-1 bg-gray-200 rounded"></div>
                            <div className="w-3/4 h-1 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.id === 'technical' && (
                      <div className="h-full p-2 bg-slate-900 text-white">
                        <div className="w-2/3 h-3 bg-blue-400 mb-2 font-mono"></div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <div className="w-full h-1 bg-green-400 rounded"></div>
                            <div className="w-4/5 h-1 bg-slate-400 rounded"></div>
                            <div className="w-full h-1 bg-slate-400 rounded"></div>
                          </div>
                          <div className="bg-slate-800 p-1 rounded">
                            <div className="w-full h-1 bg-emerald-400 mb-1"></div>
                            <div className="flex gap-1">
                              <div className="w-2 h-2 bg-blue-400 rounded"></div>
                              <div className="w-2 h-2 bg-green-400 rounded"></div>
                              <div className="w-2 h-2 bg-yellow-400 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.id === 'graduate' && (
                      <div className="h-full p-2 bg-gradient-to-b from-blue-50 to-green-50">
                        <div className="w-3/4 h-3 bg-blue-600 rounded mb-2"></div>
                        <div className="bg-white rounded p-1.5 mb-2">
                          <div className="w-full h-1.5 bg-green-400 rounded mb-1"></div>
                          <div className="w-4/5 h-1 bg-gray-200 rounded"></div>
                          <div className="w-full h-1 bg-gray-200 rounded"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-1">
                          <div className="h-3 bg-purple-200 rounded"></div>
                          <div className="h-3 bg-orange-200 rounded"></div>
                          <div className="h-3 bg-emerald-200 rounded"></div>
                        </div>
                      </div>
                    )}
                  </div>
                  {selectedTemplate === template.id && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg text-slate-800">{template.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {template.category}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-slate-600">{template.description}</p>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Features:</div>
                      <div className="flex flex-wrap gap-1">
                        {template.features.slice(0, 2).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs text-emerald-700 border-emerald-200">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Perfect for:</div>
                      <div className="text-xs text-slate-600">
                        {template.suitable.slice(0, 2).join(', ')}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="customize" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <h4 className="text-lg text-slate-800 mb-4">Customize Your Template</h4>
            
            {selectedTemplateData && (
              <div className="space-y-6">
                {/* Color Scheme */}
                <div>
                  <label className="text-slate-700 text-sm mb-3 block">Color Scheme</label>
                  <div className="grid grid-cols-5 gap-3">
                    {selectedTemplateData.colors.map((color) => (
                      <div
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`relative w-16 h-16 rounded-2xl cursor-pointer transition-all ${
                          selectedColor === color ? 'ring-2 ring-offset-2 ring-slate-400' : ''
                        }`}
                        style={{ backgroundColor: colorSchemes[color]?.primary }}
                      >
                        {selectedColor === color && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Check className="w-6 h-6 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Template Preview */}
                <div>
                  <label className="text-slate-700 text-sm mb-3 block">Preview Settings</label>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <div className="text-sm text-slate-600 mb-2">Selected Template: <span className="font-medium">{selectedTemplateData.name}</span></div>
                    <div className="text-sm text-slate-600 mb-2">Color Scheme: <span className="font-medium capitalize">{selectedColor}</span></div>
                    <div className="text-sm text-slate-600">Category: <span className="font-medium">{selectedTemplateData.category}</span></div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="export" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <h4 className="text-lg text-slate-800 mb-6">Export Your Resume</h4>
            
            <div className="space-y-6">
              {/* Format Selection */}
              <div>
                <label className="text-slate-700 text-sm mb-3 block">Export Format</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    onClick={() => setDownloadFormat('pdf')}
                    className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                      downloadFormat === 'pdf' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-center">
                      <FileText className="w-8 h-8 mx-auto mb-2 text-red-500" />
                      <div className="text-sm font-medium">PDF</div>
                      <div className="text-xs text-slate-600">Print-ready format</div>
                    </div>
                  </div>
                  
                  <div
                    onClick={() => setDownloadFormat('html')}
                    className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                      downloadFormat === 'html' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-center">
                      <FileText className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                      <div className="text-sm font-medium">HTML</div>
                      <div className="text-xs text-slate-600">Web-friendly format</div>
                    </div>
                  </div>
                  
                  <div className="p-4 border-2 border-slate-200 rounded-2xl opacity-50">
                    <div className="text-center">
                      <FileText className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                      <div className="text-sm font-medium">DOCX</div>
                      <div className="text-xs text-slate-600">Coming soon</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={generateResume}
                  disabled={isDownloading || !selectedTemplate}
                  className="flex-1 h-16 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-2xl disabled:opacity-50"
                >
                  <Download className="w-6 h-6 mr-3" />
                  <div className="text-left">
                    <div className="text-lg">{isDownloading ? 'Generating...' : 'Download Resume'}</div>
                    <div className="text-sm opacity-90">ATS-optimized {downloadFormat.toUpperCase()}</div>
                  </div>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-16 px-6 rounded-2xl border-slate-200 hover:bg-slate-50"
                >
                  <Eye className="w-6 h-6 mr-2" />
                  <div className="text-left">
                    <div>Preview</div>
                    <div className="text-sm text-slate-600">Review first</div>
                  </div>
                </Button>
              </div>

              {/* Export Tips */}
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <h5 className="text-emerald-800 mb-2">Export Tips</h5>
                    <ul className="text-sm text-emerald-700 space-y-1">
                      <li>• PDF format is recommended for job applications</li>
                      <li>• Your resume is automatically ATS-optimized</li>
                      <li>• Use "Save As PDF" in browser for best print quality</li>
                      <li>• Keep file name professional: "FirstName_LastName_Resume.pdf"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}