# Moving to 0.6

In 0.6 the root of a package is its base: what every industry uses. Accounting,
auditing and sales are imported from entries of their own. The controls, rules,
actions and types are the same; only the import path changes.

| 0.5 | 0.6 |
| --- | --- |
| `import { DataTable } from "@booki-aui/react"` | unchanged |
| `import { VoucherComposer } from "@booki-aui/react"` | `import { VoucherComposer } from "@booki-aui/react/accounting"` |
| `import { AuditFindings } from "@booki-aui/react"` | `import { AuditFindings } from "@booki-aui/react/auditing"` |
| `import { DealPipeline } from "@booki-aui/react"` | `import { DealPipeline } from "@booki-aui/react/sales"` |
| `import { voucherIssues } from "@booki-aui/core"` | `import { voucherIssues } from "@booki-aui/core/accounting"` |
| `import { localize } from "@booki-aui/core"` | `import { localize } from "@booki-aui/core/messages"` |
| `import { guardPostVoucher } from "@booki-aui/core/server"` | `import { guardPostVoucher } from "@booki-aui/core/accounting/server"` |
| `import { guard } from "@booki-aui/core/server"` | unchanged |
| `import "@booki-aui/web"` for `<booki-voucher-composer>` | `import "@booki-aui/web/accounting"` |

## How to move an app

1. The layer entries (`/base`, `/accounting`, `/auditing`, `/sales`) are in 0.5.8
   too, so you can change the imports there first and upgrade afterwards. Only
   `@booki-aui/core/standard-policy` is new in 0.6.
2. Upgrade all the Booki packages together, and run the type check. Each import
   to move is reported as "has no exported member", at its line. Find the name in
   the lists below.
3. **Without TypeScript, check the custom elements yourself.**
   `import "@booki-aui/web"` now registers only the base's tags. A
   `<booki-voucher-composer>` whose entry is not imported stays an unknown
   element, with no error. Import `@booki-aui/web/accounting`, or the control's
   own entry.
4. An import of one control, such as `@booki-aui/react/voucher-composer` or
   `@booki-aui/core/voucher`, is unchanged.

What does not change:

- The roles and duty rules that apply when you give no `policy` are still
  Booki's standard ones, for every domain, on the screen and on the server.
- `PERSON_ONLY` still holds every domain's decisions, whichever entry you import.
- `@booki-aui/angular` has no layers yet. Its root still has every control.
- `@booki-aui/styles` and `@booki-aui/icons` are unchanged.

## What moved

The lists are the difference between the exports of 0.5.8 and 0.6, read with the
TypeScript compiler.

### `@booki-aui/core`

621 names before, 170 now.

<details>
<summary><code>@booki-aui/core/accounting</code>: 192 values, 99 types</summary>

`acceptException`, `ACCOUNT_CHANGE_FIELDS`, `ACCOUNT_TYPES`, `accountingPolicy`, `accountIssues`, `accountLedger`, `accountNumberOf`, `accumulatedDepreciation`, `addCalendarDays`, `addExpenseLine`, `ageItems`, `agingBuckets`, `applyAccountRules`, `applyChanges`, `approveBatch`, `approveClaim`, `approveSupplierInvoice`, `assertApprovable`, `assertBalanced`, `assertClaimApprovable`, `assertEditable`, `assertForeignAmount`, `assertPostable`, `assertPostingAllowed`, `assertReadyToClose`, `assertReconciled`, `assertReleasable`, `assertRunnable`, `assertSubmittable`, `assertSupplierInvoiceEditable`, `assertVatReturnReady`, `batchFingerprint`, `batchIssues`, `batchTotalMinor`, `buildBalancedSalesVoucher`, `carryingAmount`, `chartOrder`, `chartSchemeFor`, `checkAccountType`, `checkAssets`, `checkChange`, `checkClass`, `checkCloseTasks`, `checkRange`, `claimIssues`, `claimTotalMinor`, `classForNumber`, `classList`, `classOf`, `classRange`, `closeBlockers`, `compareNumbers`, `completeCloseTask`, `computeVatReturn`, `confirmField`, `convertMinor`, `correctField`, `createVoucherLine`, `creditableMinor`, `currentApprovals`, `daysOverdue`, `daysUntilDue`, `DEFAULT_AGING_LIMITS`, `DEFAULT_CONFIDENCE_THRESHOLD`, `DEPRECIATION_METHODS`, `depreciationFor`, `depreciationRun`, `depreciationSchedule`, `disposeAsset`, `DRAFT_VAT_FILING`, `draftCreditNote`, `duplicatePayments`, `duplicatesOf`, `editAccount`, `EXPENSE_LINE_FIELDS`, `EXPENSE_RULES`, `expenseLineFields`, `explainVariance`, `extractNorwegianKontonummer`, `fieldsNeedingReview`, `filterEntries`, `finalizeInvoice`, `findAccount`, `findRate`, `formatEin`, `formatFinancialDate`, `formatIban`, `formatKid`, `formatKontonummer`, `formatOrganizationNumber`, `formatOrgnr`, `formatRoutingNumber`, `formatUsAccountNumber`, `generateKid`, `GENERIC_VAT_SCHEMA_EXAMPLE`, `groupAccounts`, `invoiceIssues`, `invoiceLineFields`, `invoiceTotals`, `isAccountType`, `isValidCalendarDate`, `isValidDkCvr`, `isValidEin`, `isValidIban`, `isValidIsoDate`, `isValidKid`, `isValidKidLength`, `isValidKontonummer`, `isValidOrganizationNumber`, `isValidOrgnr`, `isValidRoutingNumber`, `isValidSeOrgnr`, `isValidUsAccountNumber`, `kidCheckDigitMod10`, `kidCheckDigitMod11`, `kontonummerToIban`, `lineAmountMinor`, `lineNetMinor`, `localToday`, `markSupplierInvoicePosted`, `markVatReturnReady`, `MAX_SCHEDULE_MONTHS`, `mergeChanges`, `NO_VAT_SCHEMA_EXAMPLE`, `normalizeIban`, `normalizeIsoDate`, `normalizeOrganizationNumber`, `NS4102_SCHEME`, `openExceptions`, `overdueParties`, `parseIsoDate`, `parseLineAmount`, `partyItems`, `periodMonths`, `periodStatusOn`, `policyExceptions`, `proposalIssues`, `proposeCoding`, `RATE_SCALE`, `redactSupplierInvoice`, `rejectClaim`, `rejectSupplierInvoice`, `releaseBatch`, `removeExpenseLine`, `removeLine`, `reopenCloseTask`, `resolveChartAccount`, `resolveCustomDimension`, `resolveDimension`, `resolveVatCode`, `revalue`, `rowOfNumber`, `setBatchItems`, `setExpenseLine`, `setLineAccount`, `setLineCredit`, `setLineCustomDimension`, `setLineDebit`, `setLineDimension`, `setLineForeign`, `setLineVatCode`, `setPeriodStatus`, `signOffCloseTask`, `STANDARD_ACCOUNT`, `submitClaim`, `submitVatReturn`, `suggestMatches`, `summarize`, `summarizeClose`, `summarizeLedger`, `sumVoucher`, `SUPPLIER_INVOICE_FIELDS`, `supplierInvoiceIssues`, `TAX_CATEGORIES`, `taxBasisPoints`, `toIsoDate`, `trialBalance`, `TYPE_SCHEME`, `unbalancedVouchers`, `unmatched`, `upsertLine`, `US_CHART_SCHEME`, `validateAsset`, `validateExpenseLine`, `validateInvoiceLine`, `validateMatch`, `validateVoucherLine`, `vatBoxVouchers`, `vatPostings`, `vatReturnIssues`, `vatSchemaIssues`, `voucherIssues`

Types: `AcceptedException`, `AccountChange`, `AccountClass`, `AccountIssue`, `AccountIssueCode`, `AccountLedger`, `AccountLedgerRow`, `AccountOption`, `AccountType`, `AgedItem`, `AgingBucket`, `AgingReport`, `AgingRow`, `BankLine`, `BatchApproval`, `BookedSupplierInvoice`, `ChartAccount`, `ChartGroup`, `ChartScheme`, `CloseSummary`, `CloseTask`, `CloseTaskStatus`, `DepreciationMethod`, `DepreciationRun`, `DepreciationRunOptions`, `DimensionDefinition`, `DimensionOption`, `Disposal`, `ExchangeRate`, `ExpenseAmountLine`, `ExpenseClaim`, `ExpenseClaimStatus`, `ExpenseLine`, `ExpenseLineInput`, `ExpensePolicy`, `ExpenseRule`, `ExtractedField`, `FinancialDateKind`, `FixedAsset`, `ForeignAmount`, `Invoice`, `InvoiceLine`, `InvoiceStatus`, `InvoiceTaxGroup`, `InvoiceTotals`, `KidModulus`, `LedgerEntry`, `LedgerFilter`, `LedgerRange`, `MatchStatus`, `MileageLine`, `NewVoucherLine`, `OpenForeignItem`, `OpenItem`, `OpenItemKind`, `OpenPost`, `OrganizationNumberKind`, `OverdueParty`, `PaymentBatch`, `PaymentItem`, `PerDiemLine`, `PeriodState`, `PeriodStatus`, `PolicyException`, `PostingContext`, `ProposedChange`, `ReconciliationMatch`, `ReconciliationSummary`, `RedactedSupplierInvoice`, `Revaluation`, `RunAccount`, `SalesVoucherAccounts`, `ScheduleEntry`, `SkipCode`, `SupplierInvoice`, `SupplierInvoiceCoding`, `SupplierInvoiceContext`, `SupplierInvoiceField`, `SupplierInvoiceFields`, `SupplierInvoiceStatus`, `TaxCategory`, `TrialBalance`, `TrialBalanceRow`, `TrialBalanceTotals`, `Variance`, `VarianceVoucher`, `VatAccounts`, `VatBoxResult`, `VatBoxVoucher`, `VatReturnBox`, `VatReturnComputation`, `VatReturnFiling`, `VatReturnSchema`, `VatReturnStatus`, `VatTransaction`, `VoucherBalance`, `VoucherDimension`, `VoucherLine`, `VoucherRules`

</details>

<details>
<summary><code>@booki-aui/core/auditing</code>: 49 values, 28 types</summary>

`acceptAnswer`, `assertAnswered`, `assertConfirmable`, `assertReadyForSignOff`, `auditingPolicy`, `checkFindingBasis`, `checkFindingCategory`, `checkPopulation`, `CLIENT_REQUEST_PATCH_FIELDS`, `CLIENT_REQUEST_STATUSES`, `CONFIDENTIAL_MARKER`, `confirmFinding`, `createFinding`, `createRequest`, `drawSample`, `editFinding`, `editRequest`, `EMPTY_WORKPAPER`, `FINDING_BASES`, `FINDING_CATEGORIES`, `FINDING_PATCH_FIELDS`, `findingIssues`, `linkSource`, `materiality`, `overdue`, `populationTotalMinor`, `recordAnswer`, `redactFinding`, `redactRequest`, `rejectAnswer`, `remind`, `reopenFinding`, `requestIssues`, `SAMPLE_METHODS`, `sendRequest`, `setBasis`, `setConclusion`, `setItemEvidence`, `setItemNote`, `setItemResult`, `setItemTickMark`, `signOffWorkpaper`, `startWorkpaper`, `summarizeSample`, `TEST_RESULTS`, `WITHDRAW_REASON_MIN`, `withdrawFinding`, `withdrawSignOff`, `workpaperIssues`

Types: `ClientRecipient`, `ClientRequest`, `ClientRequestPatch`, `ClientRequestStatus`, `Finding`, `FindingBasis`, `FindingCategory`, `FindingLogAction`, `FindingLogEntry`, `FindingPatch`, `FindingStatus`, `Materiality`, `MaterialityInput`, `NewClientRequest`, `NewFinding`, `PopulationItem`, `RedactedClientRequest`, `RedactedFinding`, `Sample`, `SampleMethod`, `SampleOptions`, `SampleSummary`, `SignOff`, `SignOffRole`, `TestResult`, `TickMark`, `Workpaper`, `WorkpaperItem`

</details>

<details>
<summary><code>@booki-aui/core/sales</code>: 46 values, 25 types</summary>

`ACTIVITY_KINDS`, `activityIssues`, `annualMinorOf`, `arrByCustomer`, `arrOn`, `assertAgreements`, `assertStages`, `closeDeal`, `completeTask`, `DEAL_VALUE_FIELDS`, `DEAL_VALUE_STATUSES`, `dealIssues`, `dealStage`, `findActivity`, `findDeal`, `forecast`, `FORECAST_GROUPINGS`, `forecastByPeriod`, `funnel`, `isClosed`, `lastTouch`, `logActivity`, `LOGGED_KINDS`, `monthlyOf`, `moveDeal`, `mrrOn`, `mrrSeries`, `openTasks`, `overdueTasks`, `periodOf`, `pipelineSummary`, `reachedCounts`, `RECURRING_INTERVALS`, `RECURRING_MOVEMENTS`, `recurringBridge`, `recurringCurrencies`, `recurringIssues`, `reopenDeal`, `rescheduleTask`, `salesPolicy`, `scheduleTask`, `setDealValue`, `setExpectedClose`, `timeInStage`, `timeline`, `valueCounts`

Types: `Activity`, `ActivityKind`, `CurrencyTotals`, `Deal`, `DealOutcome`, `DealValuePatch`, `DealValueStatus`, `ForecastGrouping`, `ForecastPeriod`, `Funnel`, `FunnelStep`, `FunnelStepInput`, `NewLoggedActivity`, `NewTask`, `PeriodForecast`, `PipelineStage`, `RecurringAgreement`, `RecurringBridge`, `RecurringFigures`, `RecurringInterval`, `RecurringMovement`, `StageDuration`, `StageStay`, `StageSummary`, `TimelineOptions`

</details>

<details>
<summary><code>@booki-aui/core/messages</code>: 6 values, 5 types</summary>

`BookiError`, `isBookiError`, `localize`, `MESSAGES`, `msg`, `msgIn`

Types: `MessageCode`, `MessageLanguage`, `MessageParam`, `MessageParams`, `MessageTemplate`

</details>

<details>
<summary><code>@booki-aui/core/standard-policy</code>: 1 values, 0 types</summary>

`standardPolicy`

</details>

### `@booki-aui/core/server`

28 names before, 20 now.

<details>
<summary><code>@booki-aui/core/accounting/server</code>: 5 values, 0 types</summary>

`guardClosePeriod`, `guardFinalizeInvoice`, `guardPostVoucher`, `guardReleasePayments`, `guardSubmitVatReturn`

</details>

<details>
<summary><code>@booki-aui/core/auditing/server</code>: 2 values, 0 types</summary>

`guardConfirmFinding`, `guardSignDocument`

</details>

<details>
<summary><code>@booki-aui/core/sales/server</code>: 1 values, 0 types</summary>

`guardCloseDeal`

</details>

### `@booki-aui/react`

633 names before, 243 now.

<details>
<summary><code>@booki-aui/react/accounting</code>: 171 values, 96 types</summary>

`accountingPeriod`, `AccountingPeriodControl`, `AccountingPeriodList`, `AccountingPeriodOption`, `AccountingPeriodRoot`, `AccountingPeriodSelect`, `AccountingPeriodTrigger`, `AccountPicker`, `accountPicker`, `AccountPickerControl`, `AccountPickerEmpty`, `AccountPickerInput`, `AccountPickerList`, `AccountPickerOption`, `AccountPickerRoot`, `AgedBalances`, `agedBalances`, `AgedBalancesBack`, `AgedBalancesBucket`, `AgedBalancesDate`, `AgedBalancesNext`, `AgedBalancesParty`, `AgedBalancesPrev`, `AgedBalancesRoot`, `AgedBalancesSearch`, `AgedBalancesSort`, `AgingChart`, `agingChart`, `AgingChartBucket`, `AgingChartClear`, `AgingChartRoot`, `bankAccount`, `BankAccountInput`, `BankAccountRoot`, `BankReconciliation`, `bankReconciliation`, `BankReconciliationApprove`, `BankReconciliationMatch`, `BankReconciliationReject`, `BankReconciliationRoot`, `CashflowWaterfall`, `cashflowWaterfall`, `CashflowWaterfallRoot`, `CashflowWaterfallStep`, `ChartOfAccounts`, `chartOfAccounts`, `ChartOfAccountsActive`, `ChartOfAccountsCell`, `ChartOfAccountsClasses`, `ChartOfAccountsCommit`, `ChartOfAccountsDiscard`, `ChartOfAccountsHeading`, `ChartOfAccountsNext`, `ChartOfAccountsOrder`, `ChartOfAccountsPrev`, `ChartOfAccountsRoot`, `ChartOfAccountsSearch`, `ChartOfAccountsSort`, `ChartOfAccountsStatus`, `ChartOfAccountsVat`, `CloseChecklist`, `closeChecklist`, `CloseChecklistComplete`, `CloseChecklistReopen`, `CloseChecklistRoot`, `CloseChecklistSignOff`, `ExpenseClaim`, `expenseClaim`, `ExpenseClaimAccept`, `ExpenseClaimAdd`, `ExpenseClaimApprove`, `ExpenseClaimCell`, `ExpenseClaimPick`, `ExpenseClaimReject`, `ExpenseClaimRemove`, `ExpenseClaimRoot`, `ExpenseClaimSubmit`, `financialDate`, `FinancialDateField`, `FinancialDateRoot`, `FixedAssetRegister`, `fixedAssetRegister`, `FixedAssetRegisterBack`, `FixedAssetRegisterCell`, `FixedAssetRegisterConfirm`, `FixedAssetRegisterDiscard`, `FixedAssetRegisterDispose`, `FixedAssetRegisterOpen`, `FixedAssetRegisterPeriod`, `FixedAssetRegisterPropose`, `FixedAssetRegisterRoot`, `IbanInput`, `ibanInput`, `IbanRoot`, `InvoiceEditor`, `invoiceEditor`, `InvoiceEditorAdd`, `InvoiceEditorCell`, `InvoiceEditorFinalize`, `InvoiceEditorRemove`, `InvoiceEditorRoot`, `InvoiceEditorTax`, `invoiceNumber`, `InvoiceNumberInput`, `InvoiceNumberRoot`, `LedgerTable`, `ledgerTable`, `LedgerTableBack`, `LedgerTableCrumb`, `LedgerTableDocument`, `LedgerTableFrom`, `LedgerTableLineAccount`, `LedgerTableList`, `LedgerTableNext`, `LedgerTablePrevious`, `LedgerTableRoot`, `LedgerTableRow`, `LedgerTableSearch`, `LedgerTableSort`, `LedgerTableTo`, `LedgerTableVoucher`, `organizationNumber`, `OrganizationNumberInput`, `OrganizationNumberRoot`, `PaymentBatch`, `paymentBatch`, `PaymentBatchApprove`, `PaymentBatchRelease`, `PaymentBatchRemove`, `PaymentBatchRoot`, `PaymentConfirm`, `paymentReference`, `PaymentReferenceInput`, `PaymentReferenceRoot`, `PeriodLock`, `periodLock`, `PeriodLockRoot`, `PeriodLockSet`, `ScaPrompt`, `SupplierInvoiceInbox`, `supplierInvoiceInbox`, `SupplierInvoiceInboxAccount`, `SupplierInvoiceInboxApprove`, `SupplierInvoiceInboxCell`, `SupplierInvoiceInboxConfirm`, `SupplierInvoiceInboxNext`, `SupplierInvoiceInboxPrev`, `SupplierInvoiceInboxReject`, `SupplierInvoiceInboxRoot`, `SupplierInvoiceInboxSearch`, `SupplierInvoiceInboxSelect`, `SupplierInvoiceInboxSort`, `SupplierInvoiceInboxStatusFilter`, `TaxCodeSelect`, `taxCodeSelect`, `TaxCodeSelectControl`, `TaxCodeSelectList`, `TaxCodeSelectOption`, `TaxCodeSelectRoot`, `TaxCodeSelectTrigger`, `VatReturn`, `vatReturn`, `VatReturnBack`, `VatReturnBoxButton`, `VatReturnReady`, `VatReturnRoot`, `VatReturnSubmit`, `VoucherComposer`, `voucherComposer`, `VoucherComposerRoot`, `VoucherLines`

Types: `AccountChange`, `AccountingPeriodSelectProps`, `AccountIssue`, `AccountOption`, `AccountPickerProps`, `AccountType`, `AgedBalancesProps`, `AgedItem`, `AgedParty`, `AgingBucket`, `AgingBucketTotal`, `AgingChartDrilled`, `AgingChartProps`, `AgingRow`, `AgingTotals`, `AssetRow`, `BankAccountInputProps`, `BankAccountValue`, `BankLine`, `BankReconciliationProps`, `BookedSupplierInvoice`, `CashflowStep`, `CashflowWaterfallProps`, `ChartAccount`, `ChartOfAccountsProps`, `ChartRow`, `ChartScheme`, `ChartTaxCode`, `CloseChecklistProps`, `CloseTask`, `DepreciationRun`, `DimensionOption`, `Disposal`, `ExpenseClaimData`, `ExpenseClaimProps`, `ExpenseExceptionState`, `ExpenseLine`, `ExpenseLineInput`, `ExpensePolicy`, `ExpenseRule`, `FinancialDateFieldProps`, `FixedAsset`, `FixedAssetRegisterProps`, `IbanInputProps`, `Invoice`, `InvoiceEditorProps`, `InvoiceLine`, `InvoiceLinePatch`, `InvoiceNumberInputProps`, `InvoiceTotals`, `LedgerDocument`, `LedgerEntry`, `LedgerTableProps`, `LedgerView`, `LedgerVoucherRef`, `LedgerVoucherSummary`, `OpenItem`, `OpenItemKind`, `OpenPost`, `OrganizationNumberInputProps`, `OverdueParty`, `PaymentBatchData`, `PaymentBatchProps`, `PaymentConfirmProps`, `PaymentItem`, `PaymentReferenceInputProps`, `PaymentSummary`, `PeriodLockProps`, `PeriodState`, `PeriodStatus`, `PolicyException`, `ReconciliationMatch`, `RunAccount`, `ScaPromptProps`, `ScheduleEntry`, `StandardAccount`, `SupplierInvoice`, `SupplierInvoiceCoding`, `SupplierInvoiceField`, `SupplierInvoiceInboxProps`, `SupplierInvoiceStatus`, `SupplierInvoiceSummary`, `TaxCategory`, `TaxCodeSelectProps`, `VatBoxSummary`, `VatReturnFiling`, `VatReturnProps`, `VatReturnSchema`, `VatReturnStatus`, `VatReturnSubmission`, `VatTransaction`, `VoucherComposerProps`, `VoucherLine`, `VoucherLinesProps`, `VoucherRowError`, `WaterfallStep`

</details>

<details>
<summary><code>@booki-aui/react/auditing</code>: 39 values, 28 types</summary>

`AttestationStatus`, `attestationStatus`, `AttestationStatusRoot`, `AuditFindings`, `auditFindings`, `AuditFindingsConfirm`, `AuditFindingsReason`, `AuditFindingsReopen`, `AuditFindingsRoot`, `AuditFindingsWithdraw`, `AuditWorkpaper`, `auditWorkpaper`, `AuditWorkpaperCell`, `AuditWorkpaperConclusion`, `AuditWorkpaperDraw`, `AuditWorkpaperMethod`, `AuditWorkpaperPrepare`, `AuditWorkpaperResult`, `AuditWorkpaperReview`, `AuditWorkpaperRoot`, `AuditWorkpaperSampler`, `AuditWorkpaperTick`, `AuditWorkpaperWithdraw`, `ClientRequests`, `clientRequests`, `ClientRequestsAccept`, `ClientRequestsReason`, `ClientRequestsReject`, `ClientRequestsRemind`, `ClientRequestsRoot`, `ClientRequestsSend`, `EvidenceList`, `evidenceList`, `EvidenceListKind`, `EvidenceListLink`, `EvidenceListRemove`, `EvidenceListRoot`, `FINDING_BASES`, `FINDING_CATEGORIES`

Types: `Attachment`, `AttachmentFile`, `AttachmentKind`, `AttachmentRegion`, `AttestationStatusProps`, `AttestationStatusValue`, `AuditFindingsProps`, `AuditWorkpaperProps`, `ClientRecipient`, `ClientRequest`, `ClientRequestsProps`, `ClientRequestStatus`, `DrawSampleOptions`, `EvidenceListProps`, `Finding`, `FindingBasis`, `FindingCategory`, `FindingEvidence`, `FindingStatus`, `Materiality`, `MaterialityInput`, `PopulationItem`, `SampleMethod`, `SampleSummary`, `TestResult`, `TickMark`, `Workpaper`, `WorkpaperItem`

</details>

<details>
<summary><code>@booki-aui/react/sales</code>: 31 values, 25 types</summary>

`ActivityTimeline`, `activityTimeline`, `ActivityTimelineComplete`, `ActivityTimelineRemove`, `ActivityTimelineRoot`, `DealPipeline`, `dealPipeline`, `DealPipelineLost`, `DealPipelineMove`, `DealPipelineReason`, `DealPipelineReopen`, `DealPipelineRoot`, `DealPipelineWon`, `ForecastChart`, `forecastChart`, `ForecastChartGrouping`, `ForecastChartPeriod`, `ForecastChartRoot`, `FunnelChart`, `funnelChart`, `FunnelChartRoot`, `FunnelChartStep`, `RecurringRevenue`, `recurringRevenue`, `RecurringRevenueMovement`, `RecurringRevenueRoot`, `RecurringRevenueView`, `stageDuration`, `StageDurationChart`, `StageDurationRoot`, `StageDurationStage`

Types: `Activity`, `ActivityKind`, `ActivityTimelineProps`, `CurrencyTotals`, `Deal`, `DealOutcome`, `DealPipelineProps`, `DealValueStatus`, `ForecastChartProps`, `ForecastGrouping`, `ForecastPeriod`, `FunnelChartProps`, `FunnelStep`, `FunnelStepInput`, `PipelineOwner`, `PipelineStage`, `RecurringAgreement`, `RecurringMovement`, `RecurringRevenueProps`, `RecurringView`, `StageDuration`, `StageDurationProps`, `StageStay`, `StageSummary`, `TimelinePerson`

</details>

### `@booki-aui/primitives`

290 names before, 110 now.

<details>
<summary><code>@booki-aui/primitives/accounting</code>: 69 values, 73 types</summary>

`accountingPeriod`, `accountPicker`, `activeKey`, `agedBalances`, `agingChart`, `AMOUNTS`, `amountText`, `bankAccount`, `bankReconciliation`, `bound`, `buildItems`, `cashflowWaterfall`, `cellKey`, `chartColumns`, `chartOfAccounts`, `closeChecklist`, `closed`, `compute`, `computeValid`, `contextOf`, `DEFAULT_ACCUMULATED`, `DEFAULT_EXPENSE`, `DEFAULT_PAGE_SIZE`, `DEFAULT_TOP`, `defaultLabel`, `draftKey`, `drill`, `expenseClaim`, `financialDate`, `fixedAssetRegister`, `heldAsDraft`, `ibanInput`, `InvalidAmountError`, `invoiceEditor`, `invoiceNumber`, `ledgerTable`, `lineOf`, `matchingAccounts`, `nextId`, `nextLineId`, `NO_BOXES`, `NO_POLICY`, `normalizeValue`, `organizationNumber`, `paymentBatch`, `paymentReference`, `periodLock`, `policyOf`, `postingOf`, `PROPOSE_FORMAT`, `range`, `report`, `resolveAccount`, `resolveCode`, `resolveInitial`, `rulesOf`, `runOptions`, `safeTotals`, `SECRET_FIELD`, `supplierInvoiceInbox`, `taxCodeSelect`, `thisMonth`, `todayOf`, `toValue`, `vatReturn`, `voucherComposer`, `voucherLines`, `voucherSummary`, `withBalance`

Types: `AccountingPeriodOptions`, `AccountingPeriodSelectAgentItem`, `AccountingPeriodState`, `AccountPickerAgentItem`, `AccountPickerOptions`, `AccountPickerState`, `AgedBalancesDetails`, `AgedBalancesOptions`, `AgedParty`, `AgingBucketTotal`, `AgingChartDetails`, `AgingChartDrilled`, `AgingChartOptions`, `AgingTotals`, `AssetRow`, `BankAccountOptions`, `BankAccountState`, `BankAccountValue`, `BankKind`, `BankReconciliationOptions`, `CashflowStep`, `CashflowWaterfallDetails`, `CashflowWaterfallOptions`, `CashflowWaterfallWaterfallStep`, `ChartClassSummary`, `ChartOfAccountsDetails`, `ChartOfAccountsOptions`, `ChartRow`, `ChartTaxCode`, `CloseChecklistOptions`, `Core`, `EditableField`, `EditState`, `ExpenseClaimOptions`, `ExpenseExceptionState`, `FinancialDateOptions`, `FinancialDateState`, `FixedAssetRegisterDetails`, `FixedAssetRegisterOptions`, `IbanOptions`, `IbanState`, `InvoiceEditorOptions`, `InvoiceLinePatch`, `InvoiceNumberOptions`, `InvoiceNumberState`, `LedgerDocument`, `LedgerTableDetails`, `LedgerTableOptions`, `LedgerView`, `LedgerVoucherRef`, `LedgerVoucherSummary`, `LineExtras`, `LineField`, `OrganizationNumberOptions`, `OrganizationNumberState`, `PaymentBatchOptions`, `PaymentReferenceOptions`, `PaymentReferenceState`, `PaymentSummary`, `PeriodLockOptions`, `RefKind`, `RowError`, `StandardAccount`, `SupplierInvoiceInboxOptions`, `SupplierInvoiceSummary`, `TaxCodeSelectAgentItem`, `TaxCodeSelectOptions`, `TaxCodeSelectState`, `VatBoxSummary`, `VatReturnDetails`, `VatReturnOptions`, `VatReturnSubmission`, `VoucherComposerOptions`

</details>

<details>
<summary><code>@booki-aui/primitives/auditing</code>: 12 values, 10 types</summary>

`attestationStatus`, `auditFindings`, `auditWorkpaper`, `clientRequests`, `evidenceList`, `figures`, `FINDING_FORMAT`, `nextFindingId`, `nextRequestId`, `REQUEST_FORMAT`, `signed`, `statusLabelFor`

Types: `AttestationStatusAgentItem`, `AttestationStatusOptions`, `AttestationStatusState`, `AttestationStatusValue`, `AuditFindingsOptions`, `AuditWorkpaperOptions`, `ClientRequestsOptions`, `DrawSampleOptions`, `EvidenceListOptions`, `FindingEvidence`

</details>

<details>
<summary><code>@booki-aui/primitives/sales</code>: 8 values, 8 types</summary>

`ACTIVITY_FORMAT`, `activityTimeline`, `DEAL_FORMAT`, `dealPipeline`, `forecastChart`, `funnelChart`, `recurringRevenue`, `stageDuration`

Types: `ActivityTimelineOptions`, `DealPipelineOptions`, `ForecastChartOptions`, `FunnelChartOptions`, `PipelineOwner`, `RecurringRevenueOptions`, `StageDurationOptions`, `TimelinePerson`

</details>

### `@booki-aui/vue`, `svelte`, `solid` and `web`

The same 35 controls moved in each. In `web` the names end in `Elements`, and
the tags move with them.

<details>
<summary><code>/accounting</code>: 24 controls</summary>

`AccountingPeriodSelect`, `AccountPicker`, `AgedBalances`, `AgingChart`, `BankAccountInput`, `BankReconciliation`, `CashflowWaterfall`, `ChartOfAccounts`, `CloseChecklist`, `ExpenseClaim`, `FinancialDateField`, `FixedAssetRegister`, `IbanInput`, `InvoiceEditor`, `InvoiceNumberInput`, `LedgerTable`, `OrganizationNumberInput`, `PaymentBatch`, `PaymentReferenceInput`, `PeriodLock`, `SupplierInvoiceInbox`, `TaxCodeSelect`, `VatReturn`, `VoucherComposer`

</details>

<details>
<summary><code>/auditing</code>: 5 controls</summary>

`AttestationStatus`, `AuditFindings`, `AuditWorkpaper`, `ClientRequests`, `EvidenceList`

</details>

<details>
<summary><code>/sales</code>: 6 controls</summary>

`ActivityTimeline`, `DealPipeline`, `ForecastChart`, `FunnelChart`, `RecurringRevenue`, `StageDuration`

</details>
