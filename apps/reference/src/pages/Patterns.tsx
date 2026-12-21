import { useState } from 'react';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BgColorsOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Badge,
  Button,
  Checklist,
  DecisionRow,
  EvidenceTile,
  GateChecklist,
  GlassPanel,
  HarnessAvatar,
  MetricCard,
  Monogram,
  PageHeader,
  ProgressRing,
  StatusPill,
} from '@xaylpq/ui-kit';
import type { ChecklistItem } from '@xaylpq/ui-kit';
import { t } from '../l10n';

const noteChecklist: ChecklistItem[] = [
  { id: 'n1', text: t('ref.patterns.checklist.n1'), done: false },
  { id: 'n2', text: t('ref.patterns.checklist.n2'), done: true },
  { id: 'n3', text: t('ref.patterns.checklist.n3'), done: false },
];

export function Patterns() {
  const [checks, setChecks] = useState(noteChecklist);
  const [approved, setApproved] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow={t('ref.patterns.header.eyebrow')}
        title={t('ref.patterns.header.title')}
        description={t('ref.patterns.header.description')}
        actions={<><Badge tone="violet" dot>{t('ref.patterns.header.badge')}</Badge><Button variant="primary" onClick={() => setApproved(false)} icon={<AppstoreOutlined />}>{t('ref.patterns.header.reset')}</Button></>}
      />

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">01 · Owner Console</div><h2>{t('ref.patterns.console.title')}</h2></div><span className="ov-section-note">{t('ref.patterns.console.note')}</span></div>
        <GlassPanel padding="none" className="pattern-console">
          <aside className="pattern-console-side">
            <div className="pattern-console-brand"><span>d</span><div><strong>devkit</strong><small>owner console</small></div></div>
            <div className="pattern-console-nav">
              <span className="is-active"><AppstoreOutlined /> {t('ref.patterns.console.navOverview')}</span>
              <span><FileTextOutlined /> {t('ref.patterns.console.navProjects')}</span>
              <span><CheckCircleOutlined /> {t('ref.patterns.console.navApprovals')} <Badge tone="violet">{approved ? 0 : 3}</Badge></span>
              <span><BgColorsOutlined /> {t('ref.patterns.console.navNotes')}</span>
            </div>
            <div className="pattern-console-projects">
              <small>{t('ref.patterns.console.projectsLabel')}</small>
              <span><Monogram code="AP" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Atlas Personal</span>
              <span><Monogram code="AT" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Atlas</span>
              <span><Monogram code="DV" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Devkit</span>
            </div>
            <div className="pattern-console-sync"><i /><span>{t('ref.common.pcOnline')}</span><small>{t('ref.patterns.console.syncSeconds')}</small></div>
          </aside>
          <div className="pattern-console-main">
            <div className="pattern-console-head">
              <div><div className="dk-eyebrow">{t('ref.patterns.console.greetingDate')}</div><h2>{t('ref.patterns.console.greeting')}</h2><p>{t('ref.patterns.console.greetingBody')}</p></div>
              <Button variant="primary" size="sm" icon={<PlusOutlined />}>{t('ref.patterns.console.newTicket')}</Button>
            </div>
            <div className="pattern-console-metrics">
              <MetricCard label={t('ref.patterns.console.metricInProgress')} value="10" caption={t('ref.patterns.console.metricInProgressCaption')} icon={<AppstoreOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
              <MetricCard label={t('ref.patterns.console.metricWaiting')} value={approved ? '0' : '3'} caption={approved ? t('ref.patterns.console.metricWaitingCaptionApproved') : t('ref.patterns.console.metricWaitingCaption')} icon={<CheckCircleOutlined />} tone="amber" />
              <MetricCard label={t('ref.patterns.console.metricCoverage')} value="88" suffix="%" caption={t('ref.patterns.console.metricCoverageCaption')} icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
            </div>
            <GlassPanel padding="md" className="pattern-console-queue">
              <div className="pattern-console-queue-head"><div><div className="dk-eyebrow">{t('ref.patterns.console.queueEyebrow')}</div><h3>{approved ? t('ref.patterns.console.allDecisionsDone') : t('ref.patterns.console.queueAwaiting')}</h3></div><span className="ov-text-link">{t('ref.patterns.console.allApprovals')} <ArrowRightOutlined /></span></div>
              {approved ? (
                <div className="pattern-approved"><span><CheckCircleOutlined /></span><div><strong>{t('ref.patterns.console.allDecisionsDone')}</strong><p>{t('ref.patterns.console.approvedBody')}</p></div></div>
              ) : (
                <>
                  <DecisionRow kind="release" meta={t('ref.patterns.console.releaseMeta')} title={t('ref.patterns.console.releaseTitle')} description={t('ref.patterns.console.releaseDescription')} actions={<Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => setApproved(true)}>{t('ref.common.approve')}</Button>} />
                  <DecisionRow kind="ticket" meta={t('ref.patterns.console.ticketMeta')} title={t('ref.patterns.console.ticketTitle')} description={t('ref.patterns.console.ticketDescription')} actions={<Button variant="glass" size="sm">{t('ref.common.open')}</Button>} />
                </>
              )}
            </GlassPanel>
          </div>
        </GlassPanel>
      </section>

      <div className="layout-two-col pattern-two-col">
        <section className="layout-section">
          <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.patterns.release.eyebrow')}</div><h2>{t('ref.patterns.release.title')}</h2></div><span className="ov-section-note">{t('ref.patterns.release.note')}</span></div>
          <GlassPanel padding="md" className="pattern-release">
            <div className="pattern-release-head"><div><Badge tone="teal" dot>Release · AP-142</Badge><h3>{t('ref.patterns.release.ticketTitle')}</h3><p>PR #48 · head a83f2c4 · Atlas Personal</p></div><ProgressRing value={100} size={55} stroke={5} /></div>
            <div className="pattern-release-evidence">
              <EvidenceTile kind="playwright" title={t('ref.patterns.release.evidencePlaywrightTitle')} meta={t('ref.patterns.release.evidencePlaywrightMeta')} />
              <EvidenceTile kind="tests" title={t('ref.patterns.release.evidenceTestsTitle')} meta={t('ref.patterns.release.evidenceTestsMeta')} />
              <EvidenceTile kind="security" title={t('ref.patterns.release.evidenceSecurityTitle')} meta="0 critical · 0 high" />
            </div>
            <GateChecklist
              eyebrow={approved ? t('ref.patterns.release.gateEyebrowApproved') : t('ref.patterns.release.gateEyebrow')}
              title={approved ? t('ref.patterns.release.gateTitleApproved') : t('ref.patterns.release.gateTitle')}
              description={approved ? t('ref.patterns.release.gateDescriptionApproved') : t('ref.patterns.release.gateDescription')}
              items={[
                { label: t('ref.patterns.release.gateReviewerLabel'), detail: t('ref.patterns.release.gateReviewerDetail'), state: 'ok' },
                { label: t('ref.patterns.release.gateCiLabel'), detail: t('ref.patterns.release.gateCiDetail'), state: 'ok' },
                { label: t('ref.patterns.release.gateApprovalLabel'), detail: approved ? t('ref.patterns.release.gateApprovalDetailApproved') : t('ref.patterns.release.gateApprovalDetail'), state: approved ? 'ok' : 'wait' },
              ]}
              footer={<><strong>{t('ref.common.afterDecision')}</strong> {t('ref.common.afterDecisionFlow')}</>}
            >
              <Button variant={approved ? 'success' : 'primary'} block icon={approved ? <CheckCircleOutlined /> : <RocketOutlined />} onClick={() => setApproved(true)} disabled={approved}>{approved ? t('ref.common.approvedRelease') : t('ref.common.approveRelease')}</Button>
            </GateChecklist>
          </GlassPanel>
        </section>

        <section className="layout-section">
          <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.patterns.notes.eyebrow')}</div><h2>{t('ref.patterns.notes.title')}</h2></div><span className="ov-section-note">{t('ref.patterns.notes.note')}</span></div>
          <GlassPanel padding="none" className="pattern-notes">
            <div className="pattern-notes-top"><Badge tone="info" dot><Monogram code="AP" size={19} color="#5b5ce6" soft="rgba(91,92,230,.12)" /> Atlas Personal</Badge><span>{t('ref.patterns.notes.topStatus')}</span><Button variant="glass" size="sm" icon={<FileTextOutlined />}>{t('ref.patterns.notes.ticketFromSelection')}</Button></div>
            <div className="pattern-notes-body">
              <div className="pattern-note-title">{t('ref.patterns.notes.noteTitle')}</div>
              <div className="pattern-note-meta">{t('ref.patterns.notes.noteMeta')}</div>
              <p>{t('ref.patterns.notes.noteIntro')}</p>
              <p className="pattern-note-lines">{t('ref.patterns.notes.noteLine1')}<br />{t('ref.patterns.notes.noteLine2')}<br />{t('ref.patterns.notes.noteLine3')}</p>
              <p>{t('ref.patterns.notes.noteBody')}</p>
              <div className="pattern-note-selection"><span /> {t('ref.patterns.notes.selectionText')} <Badge tone="violet">{t('ref.patterns.notes.selectionBadge')}</Badge></div>
              <div className="pattern-note-checklist">
                <Checklist
                  title={t('ref.common.noteChecklistTitle')}
                  items={checks}
                  onToggle={(id) => setChecks((items) => items.map((item) => item.id === id ? { ...item, done: !item.done } : item))}
                />
              </div>
            </div>
          </GlassPanel>
        </section>
      </div>

      <GlassPanel padding="md" className="pattern-source-note">
        <SafetyCertificateOutlined />
        <div><strong>{t('ref.patterns.source.title')}</strong><p>{t('ref.patterns.source.body')}</p></div>
        <StatusPill tone="violet">source of truth</StatusPill>
      </GlassPanel>
    </>
  );
}
