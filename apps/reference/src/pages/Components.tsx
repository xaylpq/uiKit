import { useState } from 'react';
import {
  App as AntApp,
  Button as AntButton,
  Modal,
  Popover,
  Table,
  Tabs,
  Tooltip,
} from 'antd';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  DownloadOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CheckboxField,
  Checklist,
  DecisionRow,
  EmptyState,
  EvidenceTile,
  GateChecklist,
  GlassPanel,
  HarnessAvatar,
  MetricCard,
  Monogram,
  PageHeader,
  ProgressRing,
  SearchField,
  SelectField,
  Spinner,
  StatusPill,
  SwitchField,
  TextAreaField,
  TextField,
} from '@xaylpq/ui-kit';
import type { ChecklistItem } from '@xaylpq/ui-kit';
import { t } from '../l10n';

const tableRows = [
  { key: 'ap-142', ticket: 'AP-142', title: t('ref.components.table.pdfTitle'), stage: 'release', owner: 'DSH', coverage: '5 / 5' },
  { key: 'ap-146', ticket: 'AP-146', title: t('ref.components.table.smartRulesTitle'), stage: 'development', owner: 'Codex', coverage: t('ref.components.table.inProgress') },
  { key: 'at-76', ticket: 'AT-76', title: t('ref.components.table.datasetMapTitle'), stage: 'inbox', owner: 'Freehand', coverage: t('ref.components.table.threeCriteria') },
];

const initialChecklist: ChecklistItem[] = [
  { id: 'c1', text: t('ref.components.checklist.c1'), done: true },
  { id: 'c2', text: t('ref.components.checklist.c2'), done: true },
  { id: 'c3', text: t('ref.components.checklist.c3'), done: true },
  { id: 'c4', text: t('ref.components.checklist.c4'), done: false },
  { id: 'c5', text: t('ref.components.checklist.c5'), done: false },
];

export function Components() {
  const { message } = AntApp.useApp();
  const [name, setName] = useState<string>(() => t('ref.components.form.initialName'));
  const [role, setRole] = useState('owner');
  const [query, setQuery] = useState('');
  const [comment, setComment] = useState('');
  const [notify, setNotify] = useState(true);
  const [remind, setRemind] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [checklist, setChecklist] = useState(initialChecklist);
  const [activeEvidence, setActiveEvidence] = useState('evidence-1');

  const notifyOwner = (label: string) =>
    message.success({ content: label, duration: 2.2 });

  return (
    <>
      <PageHeader
        eyebrow={t('ref.components.header.eyebrow')}
        title={t('ref.components.header.title')}
        description={t('ref.components.header.description')}
        actions={<><Badge tone="violet">{t('ref.components.header.exportsBadge')}</Badge><Badge tone="teal">React + AntD</Badge></>}
      />

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.actions.eyebrow')}</div><h2>{t('ref.components.actions.title')}</h2></div><span className="ov-section-note">{t('ref.components.actions.note')}</span></div>
        <GlassPanel padding="md" className="comp-demo-panel">
          <div className="comp-button-row">
            <Button variant="primary" icon={<PlusOutlined />} onClick={() => notifyOwner(t('ref.components.toast.ticketCreated'))}>{t('ref.components.actions.primary')}</Button>
            <Button variant="glass" icon={<DownloadOutlined />}>{t('ref.components.actions.glass')}</Button>
            <Button variant="ghost" icon={<ArrowRightOutlined />}>{t('ref.components.actions.quiet')}</Button>
            <Button variant="success" icon={<CheckCircleOutlined />}>{t('ref.common.approve')}</Button>
            <Button variant="danger" icon={<DeleteOutlined />}>{t('ref.components.actions.delete')}</Button>
            <Button variant="glass" loading>{t('ref.components.actions.saving')}</Button>
          </div>
          <div className="comp-button-row comp-button-row-sub">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="glass">Medium</Button>
            <Button variant="glass" size="lg">Large</Button>
            <Button variant="primary" disabled icon={<RocketOutlined />}>{t('ref.components.actions.disabled')}</Button>
            <Button variant="glass" iconAfter={<ArrowRightOutlined />}>{t('ref.components.actions.iconAfter')}</Button>
          </div>
        </GlassPanel>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.identity.eyebrow')}</div><h2>{t('ref.components.identity.title')}</h2></div><span className="ov-section-note">{t('ref.components.identity.note')}</span></div>
        <div className="comp-grid-two">
          <GlassPanel padding="md">
            <div className="comp-sub-title">{t('ref.components.identity.toneTitle')}</div>
            <div className="comp-wrap">
              <Badge tone="ok" dot>{t('ref.components.identity.confirmed')}</Badge>
              <Badge tone="warn">{t('ref.components.identity.pending')}</Badge>
              <Badge tone="danger">{t('ref.components.identity.rejected')}</Badge>
              <Badge tone="info">Research</Badge>
              <Badge tone="violet">Inbox</Badge>
              <Badge tone="neutral">Backlog</Badge>
            </div>
            <div className="comp-wrap comp-wrap-spaced">
              <StatusPill tone="teal">{t('ref.components.identity.releaseReady')}</StatusPill>
              <StatusPill tone="amber">{t('ref.components.identity.reviewInProgress')}</StatusPill>
              <StatusPill tone="ok">Deployed</StatusPill>
              <StatusPill tone="violet">Inbox</StatusPill>
            </div>
          </GlassPanel>
          <GlassPanel padding="md">
            <div className="comp-sub-title">{t('ref.components.identity.peopleTitle')}</div>
            <div className="comp-identity-row">
              <Monogram code="AP" color="#5b5ce6" soft="rgba(91, 92, 230, 0.12)" />
              <Monogram code="AT" color="#128b70" soft="rgba(18, 139, 112, 0.12)" />
              <Monogram code="DV" color="#d16a2e" soft="rgba(209, 106, 46, 0.12)" />
              <span className="comp-divider" />
              <HarnessAvatar kind="dsh" size={34} />
              <HarnessAvatar kind="codex" size={34} />
              <HarnessAvatar kind="freehand" size={34} />
              <span className="comp-divider" />
              <Avatar name={t('ref.components.identity.avatarOwner')} />
              <Avatar name={t('ref.components.identity.avatarMaria')} tone="dark" />
              <Avatar name="Codex" tone="soft" />
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.input.eyebrow')}</div><h2>{t('ref.components.input.title')}</h2></div><span className="ov-section-note">{t('ref.components.input.note')}</span></div>
        <div className="comp-grid-two comp-form-grid">
          <GlassPanel padding="md">
            <div className="comp-form-row">
              <TextField label={t('ref.components.input.nameLabel')} value={name} onChange={setName} prefix={<Avatar name={name || 'A'} size={21} />} hint={t('ref.components.input.nameHint')} />
              <SelectField
                label={t('ref.components.input.roleLabel')}
                value={role}
                onChange={setRole}
                options={[
                  { value: 'owner', label: t('ref.components.input.roleOwner') },
                  { value: 'architect', label: t('ref.components.input.roleArchitect') },
                  { value: 'reviewer', label: t('ref.components.input.roleReviewer') },
                ]}
                hint={t('ref.components.input.roleHint')}
              />
            </div>
            <div className="comp-form-row comp-form-row-single">
              <TextField label={t('ref.components.input.errorDemoLabel')} value={t('ref.components.input.errorDemoValue')} error={t('ref.components.input.errorDemoMessage')} />
              <SearchField value={query} onChange={setQuery} placeholder={t('ref.components.input.searchPlaceholder')} />
            </div>
            <TextAreaField
              label={t('ref.components.input.messageLabel')}
              value={comment}
              onChange={setComment}
              placeholder={t('ref.components.input.messagePlaceholder')}
              maxLength={240}
              showCount
              hint={t('ref.components.input.messageHint')}
            />
            <div className="comp-switch-pair">
              <CheckboxField label={t('ref.components.input.notifyLabel')} hint={t('ref.components.input.notifyHint')} checked={notify} onChange={setNotify} />
              <SwitchField label={t('ref.components.input.remindLabel')} hint={t('ref.components.input.remindHint')} checked={remind} onChange={setRemind} />
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="comp-state-card">
            <div className="dk-eyebrow">{t('ref.components.input.stateEyebrow')}</div>
            <h3>{t('ref.components.input.stateTitle')}</h3>
            <div className="comp-state-list">
              <div><span>{t('ref.components.input.stateName')}</span><strong>{name || '—'}</strong></div>
              <div><span>{t('ref.components.input.stateRole')}</span><strong>{role === 'owner' ? t('ref.components.input.roleOwner') : role === 'architect' ? t('ref.components.input.roleArchitect') : t('ref.components.input.roleReviewer')}</strong></div>
              <div><span>{t('ref.components.input.stateSearch')}</span><strong>{query || t('ref.components.input.stateEmptyQuery')}</strong></div>
              <div><span>{t('ref.components.input.stateNotifications')}</span><strong>{notify ? t('ref.components.input.stateEnabled') : t('ref.components.input.stateDisabled')}</strong></div>
              <div><span>{t('ref.components.input.stateReminders')}</span><strong>{remind ? t('ref.components.input.stateEnabled') : t('ref.components.input.stateDisabled')}</strong></div>
            </div>
            <Alert tone="info" title={t('ref.components.input.behaviorTitle')}>{t('ref.components.input.behaviorBody')}</Alert>
          </GlassPanel>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.metrics.eyebrow')}</div><h2>{t('ref.components.metrics.title')}</h2></div><span className="ov-section-note">{t('ref.components.metrics.note')}</span></div>
        <div className="comp-metric-grid">
          <MetricCard label={t('ref.components.metrics.inProgressLabel')} value="10" caption={t('ref.components.metrics.inProgressCaption')} icon={<SearchOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
          <MetricCard label={t('ref.components.metrics.pendingLabel')} value="3" caption={t('ref.components.metrics.pendingCaption')} icon={<CheckCircleOutlined />} tone="amber" />
          <MetricCard label={t('ref.components.metrics.shippedLabel')} value="4" caption={t('ref.components.metrics.shippedCaption')} icon={<RocketOutlined />} tone="green" spark={[2, 2, 3, 2, 4, 3, 4, 4]} />
          <MetricCard label={t('ref.components.metrics.coverageLabel')} value="88" suffix="%" caption={t('ref.components.metrics.coverageCaption')} icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
        </div>
        <GlassPanel padding="md" className="comp-progress-strip">
          <div className="comp-progress-item"><ProgressRing value={94} size={68} stroke={6} /><div><strong>94%</strong><span>{t('ref.components.metrics.requirementsConfirmed')}</span></div></div>
          <div className="comp-progress-item"><ProgressRing value={64} size={52} stroke={5} color="var(--dk-warn)"><strong>64<small>%</small></strong></ProgressRing><div><strong>{t('ref.components.metrics.inDevelopment')}</strong><span>AP-146 · Codex</span></div></div>
          <div className="comp-progress-item"><Spinner label={t('ref.components.metrics.agentCollecting')} /></div>
          <div className="comp-progress-item comp-progress-item-end"><Badge tone="ok" dot>{t('ref.components.metrics.liveUpdate')}</Badge></div>
        </GlassPanel>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.decisions.eyebrow')}</div><h2>{t('ref.components.decisions.title')}</h2></div><span className="ov-section-note">{t('ref.components.decisions.note')}</span></div>
        <div className="comp-grid-two comp-gate-grid">
          <GlassPanel padding="md" className="comp-decisions-demo">
            <div className="dk-eyebrow">{t('ref.components.decisions.onlyYourDecisions')}</div>
            <h3 className="comp-inner-title">{t('ref.components.decisions.awaitingAnswer')}</h3>
            <DecisionRow
              kind="release"
              meta={t('ref.components.decisions.releaseMeta')}
              title={t('ref.components.decisions.releaseTitle')}
              description={t('ref.components.decisions.releaseDescription')}
              actions={<><Button variant="glass" size="sm">{t('ref.common.open')}</Button><Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => notifyOwner(t('ref.components.toast.releaseApprovedOnVps'))}>{t('ref.common.approve')}</Button></>}
            />
            <DecisionRow
              kind="ticket"
              meta={t('ref.components.decisions.ticketMeta')}
              title={t('ref.components.decisions.ticketTitle')}
              description={t('ref.components.decisions.ticketDescription')}
              actions={<><Button variant="glass" size="sm">{t('ref.common.open')}</Button><Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => notifyOwner(t('ref.components.toast.ticketMovedToResearch'))}>{t('ref.common.approve')}</Button></>}
            />
            <div className="comp-decision-note"><SafetyCertificateOutlined /> {t('ref.components.decisions.decisionNote')}</div>
          </GlassPanel>
          <GateChecklist
            eyebrow={t('ref.components.decisions.gateEyebrow')}
            title={t('ref.components.decisions.gateTitle')}
            description={t('ref.components.decisions.gateDescription')}
            items={[
              { label: t('ref.components.decisions.gateReviewerLabel'), detail: t('ref.components.decisions.gateReviewerDetail'), state: 'ok' },
              { label: t('ref.components.decisions.gateCiLabel'), detail: t('ref.components.decisions.gateCiDetail'), state: 'ok' },
              { label: t('ref.components.decisions.gateBranchLabel'), detail: t('ref.components.decisions.gateBranchDetail'), state: 'ok' },
              { label: t('ref.components.decisions.gateApprovalLabel'), detail: t('ref.components.decisions.gateApprovalDetail'), state: 'wait' },
            ]}
            footer={<><strong>{t('ref.common.afterDecision')}</strong> {t('ref.common.afterDecisionFlow')}</>}
          >
            <Button variant="primary" block icon={<CheckCircleOutlined />} onClick={() => notifyOwner(t('ref.components.toast.releaseApprovedPendingSync'))}>{t('ref.common.approveRelease')}</Button>
          </GateChecklist>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.evidence.eyebrow')}</div><h2>{t('ref.components.evidence.title')}</h2></div><span className="ov-section-note">{t('ref.components.evidence.note')}</span></div>
        <div className="comp-evidence-grid">
          {[
            { id: 'evidence-1', kind: 'playwright' as const, title: t('ref.components.evidence.playwrightTitle'), description: t('ref.components.evidence.playwrightDescription'), meta: t('ref.components.evidence.playwrightMeta') },
            { id: 'evidence-2', kind: 'tests' as const, title: t('ref.components.evidence.testsTitle'), description: t('ref.components.evidence.testsDescription'), meta: t('ref.components.evidence.testsMeta') },
            { id: 'evidence-3', kind: 'ci' as const, title: 'CI pull request #48', description: t('ref.components.evidence.ciDescription'), meta: 'run #4812 · head a83f2c4' },
            { id: 'evidence-4', kind: 'security' as const, title: t('ref.components.evidence.securityTitle'), description: t('ref.components.evidence.securityDescription'), meta: '0 critical · 0 high' },
          ].map((item) => (
            <EvidenceTile
              key={item.id}
              kind={item.kind}
              title={item.title}
              description={item.description}
              meta={item.meta}
              active={activeEvidence === item.id}
              onClick={() => setActiveEvidence(item.id)}
            />
          ))}
        </div>
        <div className="comp-grid-two comp-checklist-grid">
          <GlassPanel padding="md">
            <div className="dk-eyebrow">{t('ref.components.evidence.checklistEyebrow')}</div>
            <h3 className="comp-inner-title">{t('ref.components.evidence.checklistTitle')}</h3>
            <Checklist
              title={t('ref.common.noteChecklistTitle')}
              items={checklist}
              onToggle={(id) => setChecklist((items) => items.map((item) => item.id === id ? { ...item, done: !item.done } : item))}
            />
          </GlassPanel>
          <div className="comp-feedback-stack">
            <Alert tone="ok" title={t('ref.components.evidence.evidencePassedTitle')}>{t('ref.components.evidence.evidencePassedBody')}</Alert>
            <Alert tone="warn" title={t('ref.components.evidence.ciRunningTitle')}>{t('ref.components.evidence.ciRunningBody')}</Alert>
            <GlassPanel padding="sm" className="comp-empty-demo"><EmptyState icon={<CheckCircleOutlined />} title={t('ref.components.evidence.emptyTitle')} description={t('ref.components.evidence.emptyDescription')}/><Button variant="glass" size="sm">{t('ref.components.evidence.backToOverview')}</Button></GlassPanel>
          </div>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.components.antd.eyebrow')}</div><h2>{t('ref.components.antd.title')}</h2></div><span className="ov-section-note">Tabs · Table · Modal · Popover · Tooltip</span></div>
        <GlassPanel padding="md" className="comp-antd-panel">
          <Tabs
            defaultActiveKey="table"
            items={[
              {
                key: 'table',
                label: t('ref.components.antd.tabTable'),
                children: (
                  <Table
                    size="small"
                    pagination={false}
                    rowKey="key"
                    dataSource={tableRows}
                    columns={[
                      { title: 'ID', dataIndex: 'ticket', width: 82, render: (value: string) => <span className="ticket-id">{value}</span> },
                      { title: t('ref.components.antd.columnTicket'), dataIndex: 'title', render: (value: string) => <strong>{value}</strong> },
                      { title: t('ref.components.antd.columnStage'), dataIndex: 'stage', width: 138, render: (value: string) => <StatusPill tone={value === 'release' ? 'teal' : value === 'development' ? 'amber' : 'violet'}>{value}</StatusPill> },
                      { title: t('ref.components.antd.columnHarness'), dataIndex: 'owner', width: 105, render: (value: string) => <span className="comp-table-harness"><HarnessAvatar kind={value.toLowerCase() as 'dsh' | 'codex' | 'freehand'} size={23} /> {value}</span> },
                      { title: t('ref.components.antd.columnEvidence'), dataIndex: 'coverage', width: 128 },
                    ]}
                  />
                ),
              },
              {
                key: 'layers',
                label: t('ref.components.antd.tabLayers'),
                children: (
                  <div className="comp-rules-grid">
                    <div><CheckCircleOutlined /><div><strong>{t('ref.components.antd.ruleAntdTitle')}</strong><span>Tabs, Table, Modal, Popover, Tooltip, Select, Input, DatePicker.</span></div></div>
                    <div><CheckCircleOutlined /><div><strong>{t('ref.components.antd.ruleKitTitle')}</strong><span>{t('ref.components.antd.ruleKitBody')}</span></div></div>
                    <div><CheckCircleOutlined /><div><strong>{t('ref.components.antd.ruleProductTitle')}</strong><span>{t('ref.components.antd.ruleProductBody')}</span></div></div>
                  </div>
                ),
              },
            ]}
          />
          <div className="comp-overlays-row">
            <AntButton onClick={() => setModalOpen(true)}>{t('ref.components.antd.openModal')}</AntButton>
            <Popover title={t('ref.components.antd.popoverTitle')} content={<div className="comp-popover-copy">{t('ref.components.antd.popoverBody')}</div>} trigger="click">
              <AntButton>Popover</AntButton>
            </Popover>
            <Tooltip title={t('ref.components.antd.tooltipTitle')}>
              <AntButton>Tooltip</AntButton>
            </Tooltip>
          </div>
        </GlassPanel>
        <Modal
          open={modalOpen}
          title={t('ref.components.antd.modalTitle')}
          onCancel={() => setModalOpen(false)}
          footer={null}
          width={460}
          centered
        >
          <p className="comp-modal-copy">{t('ref.components.antd.modalBody')}</p>
          <Card padding="sm" title={t('ref.components.antd.modalCardTitle')} subtitle={t('ref.components.antd.modalCardSubtitle')}>
            <div className="comp-modal-note"><CheckCircleOutlined /> {t('ref.components.antd.modalNote')}</div>
          </Card>
          <div className="comp-modal-actions">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>{t('ref.common.cancel')}</Button>
            <Button variant="primary" icon={<CheckCircleOutlined />} onClick={() => { setModalOpen(false); notifyOwner(t('ref.components.toast.confirmed')); }}>{t('ref.common.confirm')}</Button>
          </div>
        </Modal>
      </section>
    </>
  );
}
