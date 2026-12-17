import * as jspb from 'google-protobuf'

import * as google_protobuf_empty_pb from 'google-protobuf/google/protobuf/empty_pb'; // proto import: "google/protobuf/empty.proto"
import * as google_protobuf_struct_pb from 'google-protobuf/google/protobuf/struct_pb'; // proto import: "google/protobuf/struct.proto"


export class TranscribeRequestConfig extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscribeRequestConfig.AsObject);
  getS2tPipelineId(): string;
  setS2tPipelineId(value: string): TranscribeRequestConfig;

  getDecoding(): Decoding;
  setDecoding(value: Decoding): TranscribeRequestConfig;

  getLanguageModelName(): string;
  setLanguageModelName(value: string): TranscribeRequestConfig;
  hasLanguageModelName(): boolean;
  clearLanguageModelName(): TranscribeRequestConfig;

  getPostProcessing(): PostProcessingOptions | undefined;
  setPostProcessing(value?: PostProcessingOptions): TranscribeRequestConfig;
  hasPostProcessing(): boolean;
  clearPostProcessing(): TranscribeRequestConfig;

  getUtteranceDetection(): UtteranceDetectionOptions | undefined;
  setUtteranceDetection(value?: UtteranceDetectionOptions): TranscribeRequestConfig;
  hasUtteranceDetection(): boolean;
  clearUtteranceDetection(): TranscribeRequestConfig;

  getPyannote(): Pyannote | undefined;
  setPyannote(value?: Pyannote): TranscribeRequestConfig;
  hasPyannote(): boolean;
  clearPyannote(): TranscribeRequestConfig;

  getSilero(): Silero | undefined;
  setSilero(value?: Silero): TranscribeRequestConfig;
  hasSilero(): boolean;
  clearSilero(): TranscribeRequestConfig;

  getReturnOptions(): TranscriptionReturnOptions | undefined;
  setReturnOptions(value?: TranscriptionReturnOptions): TranscribeRequestConfig;
  hasReturnOptions(): boolean;
  clearReturnOptions(): TranscribeRequestConfig;

  getLanguage(): string;
  setLanguage(value: string): TranscribeRequestConfig;
  hasLanguage(): boolean;
  clearLanguage(): TranscribeRequestConfig;

  getTask(): string;
  setTask(value: string): TranscribeRequestConfig;
  hasTask(): boolean;
  clearTask(): TranscribeRequestConfig;

  getS2tServiceConfig(): google_protobuf_struct_pb.Struct | undefined;
  setS2tServiceConfig(value?: google_protobuf_struct_pb.Struct): TranscribeRequestConfig;
  hasS2tServiceConfig(): boolean;
  clearS2tServiceConfig(): TranscribeRequestConfig;

  getS2tCloudProviderConfig(): S2tCloudProviderConfig | undefined;
  setS2tCloudProviderConfig(value?: S2tCloudProviderConfig): TranscribeRequestConfig;
  hasS2tCloudProviderConfig(): boolean;
  clearS2tCloudProviderConfig(): TranscribeRequestConfig;

  getAcousticModelLookahead(): number;
  setAcousticModelLookahead(value: number): TranscribeRequestConfig;
  hasAcousticModelLookahead(): boolean;
  clearAcousticModelLookahead(): TranscribeRequestConfig;

  getOneofLanguageModelNameCase(): TranscribeRequestConfig.OneofLanguageModelNameCase;

  getOneofPostProcessingCase(): TranscribeRequestConfig.OneofPostProcessingCase;

  getOneofUtteranceDetectionCase(): TranscribeRequestConfig.OneofUtteranceDetectionCase;

  getVoiceActivityDetectionCase(): TranscribeRequestConfig.VoiceActivityDetectionCase;

  getOneofReturnOptionsCase(): TranscribeRequestConfig.OneofReturnOptionsCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscribeRequestConfig.AsObject;
  static toObject(includeInstance: boolean, msg: TranscribeRequestConfig): TranscribeRequestConfig.AsObject;
  static serializeBinaryToWriter(message: TranscribeRequestConfig, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscribeRequestConfig;
  static deserializeBinaryFromReader(message: TranscribeRequestConfig, reader: jspb.BinaryReader): TranscribeRequestConfig;
}

export namespace TranscribeRequestConfig {
  export type AsObject = {
    s2tPipelineId: string;
    decoding: Decoding;
    languageModelName?: string;
    postProcessing?: PostProcessingOptions.AsObject;
    utteranceDetection?: UtteranceDetectionOptions.AsObject;
    pyannote?: Pyannote.AsObject;
    silero?: Silero.AsObject;
    returnOptions?: TranscriptionReturnOptions.AsObject;
    language?: string;
    task?: string;
    s2tServiceConfig?: google_protobuf_struct_pb.Struct.AsObject;
    s2tCloudProviderConfig?: S2tCloudProviderConfig.AsObject;
    acousticModelLookahead?: number;
  };

  export enum OneofLanguageModelNameCase {
    ONEOF_LANGUAGE_MODEL_NAME_NOT_SET = 0,
    LANGUAGE_MODEL_NAME = 3,
  }

  export enum OneofPostProcessingCase {
    ONEOF_POST_PROCESSING_NOT_SET = 0,
    POST_PROCESSING = 4,
  }

  export enum OneofUtteranceDetectionCase {
    ONEOF_UTTERANCE_DETECTION_NOT_SET = 0,
    UTTERANCE_DETECTION = 5,
  }

  export enum VoiceActivityDetectionCase {
    VOICE_ACTIVITY_DETECTION_NOT_SET = 0,
    PYANNOTE = 6,
    SILERO = 13,
  }

  export enum OneofReturnOptionsCase {
    ONEOF_RETURN_OPTIONS_NOT_SET = 0,
    RETURN_OPTIONS = 8,
  }

  export enum LanguageCase {
    _LANGUAGE_NOT_SET = 0,
    LANGUAGE = 9,
  }

  export enum TaskCase {
    _TASK_NOT_SET = 0,
    TASK = 10,
  }

  export enum S2tServiceConfigCase {
    _S2T_SERVICE_CONFIG_NOT_SET = 0,
    S2T_SERVICE_CONFIG = 11,
  }

  export enum S2tCloudProviderConfigCase {
    _S2T_CLOUD_PROVIDER_CONFIG_NOT_SET = 0,
    S2T_CLOUD_PROVIDER_CONFIG = 12,
  }

  export enum AcousticModelLookaheadCase {
    _ACOUSTIC_MODEL_LOOKAHEAD_NOT_SET = 0,
    ACOUSTIC_MODEL_LOOKAHEAD = 20,
  }
}

export class S2tCloudProviderConfig extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudProviderConfig.AsObject);
  getS2tCloudProviderConfigAmazon(): S2tCloudProviderConfigAmazon | undefined;
  setS2tCloudProviderConfigAmazon(value?: S2tCloudProviderConfigAmazon): S2tCloudProviderConfig;
  hasS2tCloudProviderConfigAmazon(): boolean;
  clearS2tCloudProviderConfigAmazon(): S2tCloudProviderConfig;

  getS2tCloudProviderConfigDeepgram(): S2tCloudProviderConfigDeepgram | undefined;
  setS2tCloudProviderConfigDeepgram(value?: S2tCloudProviderConfigDeepgram): S2tCloudProviderConfig;
  hasS2tCloudProviderConfigDeepgram(): boolean;
  clearS2tCloudProviderConfigDeepgram(): S2tCloudProviderConfig;

  getS2tCloudProviderConfigGoogle(): S2tCloudProviderConfigGoogle | undefined;
  setS2tCloudProviderConfigGoogle(value?: S2tCloudProviderConfigGoogle): S2tCloudProviderConfig;
  hasS2tCloudProviderConfigGoogle(): boolean;
  clearS2tCloudProviderConfigGoogle(): S2tCloudProviderConfig;

  getS2tCloudProviderConfigMicrosoft(): S2tCloudProviderConfigMicrosoft | undefined;
  setS2tCloudProviderConfigMicrosoft(value?: S2tCloudProviderConfigMicrosoft): S2tCloudProviderConfig;
  hasS2tCloudProviderConfigMicrosoft(): boolean;
  clearS2tCloudProviderConfigMicrosoft(): S2tCloudProviderConfig;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudProviderConfig.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudProviderConfig): S2tCloudProviderConfig.AsObject;
  static serializeBinaryToWriter(message: S2tCloudProviderConfig, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfig;
  static deserializeBinaryFromReader(message: S2tCloudProviderConfig, reader: jspb.BinaryReader): S2tCloudProviderConfig;
}

export namespace S2tCloudProviderConfig {
  export type AsObject = {
    s2tCloudProviderConfigAmazon?: S2tCloudProviderConfigAmazon.AsObject;
    s2tCloudProviderConfigDeepgram?: S2tCloudProviderConfigDeepgram.AsObject;
    s2tCloudProviderConfigGoogle?: S2tCloudProviderConfigGoogle.AsObject;
    s2tCloudProviderConfigMicrosoft?: S2tCloudProviderConfigMicrosoft.AsObject;
  };

  export enum S2tCloudProviderConfigAmazonCase {
    _S2T_CLOUD_PROVIDER_CONFIG_AMAZON_NOT_SET = 0,
    S2T_CLOUD_PROVIDER_CONFIG_AMAZON = 1,
  }

  export enum S2tCloudProviderConfigDeepgramCase {
    _S2T_CLOUD_PROVIDER_CONFIG_DEEPGRAM_NOT_SET = 0,
    S2T_CLOUD_PROVIDER_CONFIG_DEEPGRAM = 2,
  }

  export enum S2tCloudProviderConfigGoogleCase {
    _S2T_CLOUD_PROVIDER_CONFIG_GOOGLE_NOT_SET = 0,
    S2T_CLOUD_PROVIDER_CONFIG_GOOGLE = 3,
  }

  export enum S2tCloudProviderConfigMicrosoftCase {
    _S2T_CLOUD_PROVIDER_CONFIG_MICROSOFT_NOT_SET = 0,
    S2T_CLOUD_PROVIDER_CONFIG_MICROSOFT = 4,
  }
}

export class S2tCloudProviderConfigAmazon extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudProviderConfigAmazon.AsObject);
  getEnablePartialResultsStabilization(): boolean;
  setEnablePartialResultsStabilization(value: boolean): S2tCloudProviderConfigAmazon;
  hasEnablePartialResultsStabilization(): boolean;
  clearEnablePartialResultsStabilization(): S2tCloudProviderConfigAmazon;

  getPartialResultsStability(): string;
  setPartialResultsStability(value: string): S2tCloudProviderConfigAmazon;
  hasPartialResultsStability(): boolean;
  clearPartialResultsStability(): S2tCloudProviderConfigAmazon;

  getLanguageModelName(): string;
  setLanguageModelName(value: string): S2tCloudProviderConfigAmazon;
  hasLanguageModelName(): boolean;
  clearLanguageModelName(): S2tCloudProviderConfigAmazon;

  getVocabularyName(): string;
  setVocabularyName(value: string): S2tCloudProviderConfigAmazon;
  hasVocabularyName(): boolean;
  clearVocabularyName(): S2tCloudProviderConfigAmazon;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudProviderConfigAmazon.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigAmazon): S2tCloudProviderConfigAmazon.AsObject;
  static serializeBinaryToWriter(message: S2tCloudProviderConfigAmazon, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigAmazon;
  static deserializeBinaryFromReader(message: S2tCloudProviderConfigAmazon, reader: jspb.BinaryReader): S2tCloudProviderConfigAmazon;
}

export namespace S2tCloudProviderConfigAmazon {
  export type AsObject = {
    enablePartialResultsStabilization?: boolean;
    partialResultsStability?: string;
    languageModelName?: string;
    vocabularyName?: string;
  };

  export enum EnablePartialResultsStabilizationCase {
    _ENABLE_PARTIAL_RESULTS_STABILIZATION_NOT_SET = 0,
    ENABLE_PARTIAL_RESULTS_STABILIZATION = 1,
  }

  export enum PartialResultsStabilityCase {
    _PARTIAL_RESULTS_STABILITY_NOT_SET = 0,
    PARTIAL_RESULTS_STABILITY = 2,
  }

  export enum LanguageModelNameCase {
    _LANGUAGE_MODEL_NAME_NOT_SET = 0,
    LANGUAGE_MODEL_NAME = 3,
  }

  export enum VocabularyNameCase {
    _VOCABULARY_NAME_NOT_SET = 0,
    VOCABULARY_NAME = 4,
  }
}

export class S2tCloudProviderConfigDeepgram extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudProviderConfigDeepgram.AsObject);
  getPunctuate(): boolean;
  setPunctuate(value: boolean): S2tCloudProviderConfigDeepgram;
  hasPunctuate(): boolean;
  clearPunctuate(): S2tCloudProviderConfigDeepgram;

  getSmartFormat(): boolean;
  setSmartFormat(value: boolean): S2tCloudProviderConfigDeepgram;
  hasSmartFormat(): boolean;
  clearSmartFormat(): S2tCloudProviderConfigDeepgram;

  getNumerals(): boolean;
  setNumerals(value: boolean): S2tCloudProviderConfigDeepgram;
  hasNumerals(): boolean;
  clearNumerals(): S2tCloudProviderConfigDeepgram;

  getMeasurements(): boolean;
  setMeasurements(value: boolean): S2tCloudProviderConfigDeepgram;
  hasMeasurements(): boolean;
  clearMeasurements(): S2tCloudProviderConfigDeepgram;

  getDictation(): boolean;
  setDictation(value: boolean): S2tCloudProviderConfigDeepgram;
  hasDictation(): boolean;
  clearDictation(): S2tCloudProviderConfigDeepgram;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudProviderConfigDeepgram.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigDeepgram): S2tCloudProviderConfigDeepgram.AsObject;
  static serializeBinaryToWriter(message: S2tCloudProviderConfigDeepgram, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigDeepgram;
  static deserializeBinaryFromReader(message: S2tCloudProviderConfigDeepgram, reader: jspb.BinaryReader): S2tCloudProviderConfigDeepgram;
}

export namespace S2tCloudProviderConfigDeepgram {
  export type AsObject = {
    punctuate?: boolean;
    smartFormat?: boolean;
    numerals?: boolean;
    measurements?: boolean;
    dictation?: boolean;
  };

  export enum PunctuateCase {
    _PUNCTUATE_NOT_SET = 0,
    PUNCTUATE = 1,
  }

  export enum SmartFormatCase {
    _SMART_FORMAT_NOT_SET = 0,
    SMART_FORMAT = 2,
  }

  export enum NumeralsCase {
    _NUMERALS_NOT_SET = 0,
    NUMERALS = 3,
  }

  export enum MeasurementsCase {
    _MEASUREMENTS_NOT_SET = 0,
    MEASUREMENTS = 4,
  }

  export enum DictationCase {
    _DICTATION_NOT_SET = 0,
    DICTATION = 5,
  }
}

export class S2tCloudProviderConfigGoogle extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudProviderConfigGoogle.AsObject);
  getEnableAutomaticPunctuation(): boolean;
  setEnableAutomaticPunctuation(value: boolean): S2tCloudProviderConfigGoogle;
  hasEnableAutomaticPunctuation(): boolean;
  clearEnableAutomaticPunctuation(): S2tCloudProviderConfigGoogle;

  getEnableWordTimeOffsets(): boolean;
  setEnableWordTimeOffsets(value: boolean): S2tCloudProviderConfigGoogle;
  hasEnableWordTimeOffsets(): boolean;
  clearEnableWordTimeOffsets(): S2tCloudProviderConfigGoogle;

  getEnableWordConfidence(): boolean;
  setEnableWordConfidence(value: boolean): S2tCloudProviderConfigGoogle;
  hasEnableWordConfidence(): boolean;
  clearEnableWordConfidence(): S2tCloudProviderConfigGoogle;

  getTranscriptNormalization(): boolean;
  setTranscriptNormalization(value: boolean): S2tCloudProviderConfigGoogle;
  hasTranscriptNormalization(): boolean;
  clearTranscriptNormalization(): S2tCloudProviderConfigGoogle;

  getMaxAlternatives(): number;
  setMaxAlternatives(value: number): S2tCloudProviderConfigGoogle;
  hasMaxAlternatives(): boolean;
  clearMaxAlternatives(): S2tCloudProviderConfigGoogle;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudProviderConfigGoogle.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigGoogle): S2tCloudProviderConfigGoogle.AsObject;
  static serializeBinaryToWriter(message: S2tCloudProviderConfigGoogle, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigGoogle;
  static deserializeBinaryFromReader(message: S2tCloudProviderConfigGoogle, reader: jspb.BinaryReader): S2tCloudProviderConfigGoogle;
}

export namespace S2tCloudProviderConfigGoogle {
  export type AsObject = {
    enableAutomaticPunctuation?: boolean;
    enableWordTimeOffsets?: boolean;
    enableWordConfidence?: boolean;
    transcriptNormalization?: boolean;
    maxAlternatives?: number;
  };

  export enum EnableAutomaticPunctuationCase {
    _ENABLE_AUTOMATIC_PUNCTUATION_NOT_SET = 0,
    ENABLE_AUTOMATIC_PUNCTUATION = 1,
  }

  export enum EnableWordTimeOffsetsCase {
    _ENABLE_WORD_TIME_OFFSETS_NOT_SET = 0,
    ENABLE_WORD_TIME_OFFSETS = 2,
  }

  export enum EnableWordConfidenceCase {
    _ENABLE_WORD_CONFIDENCE_NOT_SET = 0,
    ENABLE_WORD_CONFIDENCE = 3,
  }

  export enum TranscriptNormalizationCase {
    _TRANSCRIPT_NORMALIZATION_NOT_SET = 0,
    TRANSCRIPT_NORMALIZATION = 4,
  }

  export enum MaxAlternativesCase {
    _MAX_ALTERNATIVES_NOT_SET = 0,
    MAX_ALTERNATIVES = 5,
  }
}

export class S2tCloudProviderConfigMicrosoft extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudProviderConfigMicrosoft.AsObject);
  getUseFastTranscriptionApi(): boolean;
  setUseFastTranscriptionApi(value: boolean): S2tCloudProviderConfigMicrosoft;
  hasUseFastTranscriptionApi(): boolean;
  clearUseFastTranscriptionApi(): S2tCloudProviderConfigMicrosoft;

  getUseDetailedOutputFormat(): boolean;
  setUseDetailedOutputFormat(value: boolean): S2tCloudProviderConfigMicrosoft;
  hasUseDetailedOutputFormat(): boolean;
  clearUseDetailedOutputFormat(): S2tCloudProviderConfigMicrosoft;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudProviderConfigMicrosoft.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigMicrosoft): S2tCloudProviderConfigMicrosoft.AsObject;
  static serializeBinaryToWriter(message: S2tCloudProviderConfigMicrosoft, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigMicrosoft;
  static deserializeBinaryFromReader(message: S2tCloudProviderConfigMicrosoft, reader: jspb.BinaryReader): S2tCloudProviderConfigMicrosoft;
}

export namespace S2tCloudProviderConfigMicrosoft {
  export type AsObject = {
    useFastTranscriptionApi?: boolean;
    useDetailedOutputFormat?: boolean;
  };

  export enum UseFastTranscriptionApiCase {
    _USE_FAST_TRANSCRIPTION_API_NOT_SET = 0,
    USE_FAST_TRANSCRIPTION_API = 1,
  }

  export enum UseDetailedOutputFormatCase {
    _USE_DETAILED_OUTPUT_FORMAT_NOT_SET = 0,
    USE_DETAILED_OUTPUT_FORMAT = 2,
  }
}

export class TranscriptionReturnOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscriptionReturnOptions.AsObject);
  getReturnStartOfSpeech(): boolean;
  setReturnStartOfSpeech(value: boolean): TranscriptionReturnOptions;

  getReturnAudio(): boolean;
  setReturnAudio(value: boolean): TranscriptionReturnOptions;

  getReturnConfidenceScore(): boolean;
  setReturnConfidenceScore(value: boolean): TranscriptionReturnOptions;

  getReturnAlternativeTranscriptions(): boolean;
  setReturnAlternativeTranscriptions(value: boolean): TranscriptionReturnOptions;

  getReturnAlternativeTranscriptionsNr(): number;
  setReturnAlternativeTranscriptionsNr(value: number): TranscriptionReturnOptions;

  getReturnAlternativeWords(): boolean;
  setReturnAlternativeWords(value: boolean): TranscriptionReturnOptions;

  getReturnAlternativeWordsNr(): number;
  setReturnAlternativeWordsNr(value: number): TranscriptionReturnOptions;

  getReturnWordTiming(): boolean;
  setReturnWordTiming(value: boolean): TranscriptionReturnOptions;

  getReturnEndOfSpeechCandidate(): boolean;
  setReturnEndOfSpeechCandidate(value: boolean): TranscriptionReturnOptions;

  getReturnTurnDecisions(): boolean;
  setReturnTurnDecisions(value: boolean): TranscriptionReturnOptions;

  getReturnProcessingMetrics(): boolean;
  setReturnProcessingMetrics(value: boolean): TranscriptionReturnOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscriptionReturnOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TranscriptionReturnOptions): TranscriptionReturnOptions.AsObject;
  static serializeBinaryToWriter(message: TranscriptionReturnOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscriptionReturnOptions;
  static deserializeBinaryFromReader(message: TranscriptionReturnOptions, reader: jspb.BinaryReader): TranscriptionReturnOptions;
}

export namespace TranscriptionReturnOptions {
  export type AsObject = {
    returnStartOfSpeech: boolean;
    returnAudio: boolean;
    returnConfidenceScore: boolean;
    returnAlternativeTranscriptions: boolean;
    returnAlternativeTranscriptionsNr: number;
    returnAlternativeWords: boolean;
    returnAlternativeWordsNr: number;
    returnWordTiming: boolean;
    returnEndOfSpeechCandidate: boolean;
    returnTurnDecisions: boolean;
    returnProcessingMetrics: boolean;
  };
}

export class UtteranceDetectionOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: UtteranceDetectionOptions.AsObject);
  getTranscribeNotFinal(): boolean;
  setTranscribeNotFinal(value: boolean): UtteranceDetectionOptions;
  hasTranscribeNotFinal(): boolean;
  clearTranscribeNotFinal(): UtteranceDetectionOptions;

  getNextChunkTimeout(): number;
  setNextChunkTimeout(value: number): UtteranceDetectionOptions;

  getTurnDetection(): TurnDetectionOptions | undefined;
  setTurnDetection(value?: TurnDetectionOptions): UtteranceDetectionOptions;
  hasTurnDetection(): boolean;
  clearTurnDetection(): UtteranceDetectionOptions;

  getMinAudioChunkSize(): number;
  setMinAudioChunkSize(value: number): UtteranceDetectionOptions;
  hasMinAudioChunkSize(): boolean;
  clearMinAudioChunkSize(): UtteranceDetectionOptions;

  getTranscribeNotFinalPeriodSeconds(): number;
  setTranscribeNotFinalPeriodSeconds(value: number): UtteranceDetectionOptions;
  hasTranscribeNotFinalPeriodSeconds(): boolean;
  clearTranscribeNotFinalPeriodSeconds(): UtteranceDetectionOptions;

  getOneofTranscribeNotFinalCase(): UtteranceDetectionOptions.OneofTranscribeNotFinalCase;

  getOneofTurnDetectionCase(): UtteranceDetectionOptions.OneofTurnDetectionCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UtteranceDetectionOptions.AsObject;
  static toObject(includeInstance: boolean, msg: UtteranceDetectionOptions): UtteranceDetectionOptions.AsObject;
  static serializeBinaryToWriter(message: UtteranceDetectionOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UtteranceDetectionOptions;
  static deserializeBinaryFromReader(message: UtteranceDetectionOptions, reader: jspb.BinaryReader): UtteranceDetectionOptions;
}

export namespace UtteranceDetectionOptions {
  export type AsObject = {
    transcribeNotFinal?: boolean;
    nextChunkTimeout: number;
    turnDetection?: TurnDetectionOptions.AsObject;
    minAudioChunkSize?: number;
    transcribeNotFinalPeriodSeconds?: number;
  };

  export enum OneofTranscribeNotFinalCase {
    ONEOF_TRANSCRIBE_NOT_FINAL_NOT_SET = 0,
    TRANSCRIBE_NOT_FINAL = 1,
  }

  export enum OneofTurnDetectionCase {
    ONEOF_TURN_DETECTION_NOT_SET = 0,
    TURN_DETECTION = 3,
  }

  export enum MinAudioChunkSizeCase {
    _MIN_AUDIO_CHUNK_SIZE_NOT_SET = 0,
    MIN_AUDIO_CHUNK_SIZE = 4,
  }

  export enum TranscribeNotFinalPeriodSecondsCase {
    _TRANSCRIBE_NOT_FINAL_PERIOD_SECONDS_NOT_SET = 0,
    TRANSCRIBE_NOT_FINAL_PERIOD_SECONDS = 5,
  }
}

export class PostProcessingOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: PostProcessingOptions.AsObject);
  getSpellingCorrection(): boolean;
  setSpellingCorrection(value: boolean): PostProcessingOptions;

  getNormalize(): boolean;
  setNormalize(value: boolean): PostProcessingOptions;

  getConfig(): PostProcessing | undefined;
  setConfig(value?: PostProcessing): PostProcessingOptions;
  hasConfig(): boolean;
  clearConfig(): PostProcessingOptions;

  getLlmPostProcessing(): boolean;
  setLlmPostProcessing(value: boolean): PostProcessingOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PostProcessingOptions.AsObject;
  static toObject(includeInstance: boolean, msg: PostProcessingOptions): PostProcessingOptions.AsObject;
  static serializeBinaryToWriter(message: PostProcessingOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PostProcessingOptions;
  static deserializeBinaryFromReader(message: PostProcessingOptions, reader: jspb.BinaryReader): PostProcessingOptions;
}

export namespace PostProcessingOptions {
  export type AsObject = {
    spellingCorrection: boolean;
    normalize: boolean;
    config?: PostProcessing.AsObject;
    llmPostProcessing: boolean;
  };
}

export class Transcription extends jspb.Message {
  constructor();
  constructor(opt_data?: Transcription.AsObject);
  getTranscription(): string;
  setTranscription(value: string): Transcription;

  getConfidenceScore(): number;
  setConfidenceScore(value: number): Transcription;

  getWordsList(): Array<WordDetail>;
  setWordsList(value: Array<WordDetail>): Transcription;
  clearWordsList(): Transcription;
  addWords(value?: WordDetail, index?: number): WordDetail;

  getAlternativesList(): Array<TranscriptionAlternative>;
  setAlternativesList(value: Array<TranscriptionAlternative>): Transcription;
  clearAlternativesList(): Transcription;
  addAlternatives(value?: TranscriptionAlternative, index?: number): TranscriptionAlternative;

  getDetectedLanguage(): string;
  setDetectedLanguage(value: string): Transcription;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Transcription.AsObject;
  static toObject(includeInstance: boolean, msg: Transcription): Transcription.AsObject;
  static serializeBinaryToWriter(message: Transcription, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Transcription;
  static deserializeBinaryFromReader(message: Transcription, reader: jspb.BinaryReader): Transcription;
}

export namespace Transcription {
  export type AsObject = {
    transcription: string;
    confidenceScore: number;
    wordsList: Array<WordDetail.AsObject>;
    alternativesList: Array<TranscriptionAlternative.AsObject>;
    detectedLanguage: string;
  };
}

export class TranscriptionAlternative extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscriptionAlternative.AsObject);
  getTranscript(): string;
  setTranscript(value: string): TranscriptionAlternative;

  getConfidence(): number;
  setConfidence(value: number): TranscriptionAlternative;

  getWordsList(): Array<WordDetail>;
  setWordsList(value: Array<WordDetail>): TranscriptionAlternative;
  clearWordsList(): TranscriptionAlternative;
  addWords(value?: WordDetail, index?: number): WordDetail;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscriptionAlternative.AsObject;
  static toObject(includeInstance: boolean, msg: TranscriptionAlternative): TranscriptionAlternative.AsObject;
  static serializeBinaryToWriter(message: TranscriptionAlternative, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscriptionAlternative;
  static deserializeBinaryFromReader(message: TranscriptionAlternative, reader: jspb.BinaryReader): TranscriptionAlternative;
}

export namespace TranscriptionAlternative {
  export type AsObject = {
    transcript: string;
    confidence: number;
    wordsList: Array<WordDetail.AsObject>;
  };
}

export class WordDetail extends jspb.Message {
  constructor();
  constructor(opt_data?: WordDetail.AsObject);
  getStartTime(): number;
  setStartTime(value: number): WordDetail;

  getEndTime(): number;
  setEndTime(value: number): WordDetail;

  getWord(): string;
  setWord(value: string): WordDetail;

  getConfidence(): number;
  setConfidence(value: number): WordDetail;

  getWordAlternativesList(): Array<WordAlternative>;
  setWordAlternativesList(value: Array<WordAlternative>): WordDetail;
  clearWordAlternativesList(): WordDetail;
  addWordAlternatives(value?: WordAlternative, index?: number): WordAlternative;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): WordDetail.AsObject;
  static toObject(includeInstance: boolean, msg: WordDetail): WordDetail.AsObject;
  static serializeBinaryToWriter(message: WordDetail, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): WordDetail;
  static deserializeBinaryFromReader(message: WordDetail, reader: jspb.BinaryReader): WordDetail;
}

export namespace WordDetail {
  export type AsObject = {
    startTime: number;
    endTime: number;
    word: string;
    confidence: number;
    wordAlternativesList: Array<WordAlternative.AsObject>;
  };
}

export class WordAlternative extends jspb.Message {
  constructor();
  constructor(opt_data?: WordAlternative.AsObject);
  getWord(): string;
  setWord(value: string): WordAlternative;

  getConfidence(): number;
  setConfidence(value: number): WordAlternative;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): WordAlternative.AsObject;
  static toObject(includeInstance: boolean, msg: WordAlternative): WordAlternative.AsObject;
  static serializeBinaryToWriter(message: WordAlternative, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): WordAlternative;
  static deserializeBinaryFromReader(message: WordAlternative, reader: jspb.BinaryReader): WordAlternative;
}

export namespace WordAlternative {
  export type AsObject = {
    word: string;
    confidence: number;
  };
}

export class TranscribeStreamRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscribeStreamRequest.AsObject);
  getAudioChunk(): Uint8Array | string;
  getAudioChunk_asU8(): Uint8Array;
  getAudioChunk_asB64(): string;
  setAudioChunk(value: Uint8Array | string): TranscribeStreamRequest;

  getEndOfStream(): boolean;
  setEndOfStream(value: boolean): TranscribeStreamRequest;

  getConfig(): TranscribeRequestConfig | undefined;
  setConfig(value?: TranscribeRequestConfig): TranscribeStreamRequest;
  hasConfig(): boolean;
  clearConfig(): TranscribeStreamRequest;

  getMuteAudio(): boolean;
  setMuteAudio(value: boolean): TranscribeStreamRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscribeStreamRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TranscribeStreamRequest): TranscribeStreamRequest.AsObject;
  static serializeBinaryToWriter(message: TranscribeStreamRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscribeStreamRequest;
  static deserializeBinaryFromReader(message: TranscribeStreamRequest, reader: jspb.BinaryReader): TranscribeStreamRequest;
}

export namespace TranscribeStreamRequest {
  export type AsObject = {
    audioChunk: Uint8Array | string;
    endOfStream: boolean;
    config?: TranscribeRequestConfig.AsObject;
    muteAudio: boolean;
  };
}

export class TranscribeStreamResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscribeStreamResponse.AsObject);
  getTranscriptionsList(): Array<Transcription>;
  setTranscriptionsList(value: Array<Transcription>): TranscribeStreamResponse;
  clearTranscriptionsList(): TranscribeStreamResponse;
  addTranscriptions(value?: Transcription, index?: number): Transcription;

  getTime(): number;
  setTime(value: number): TranscribeStreamResponse;

  getFinal(): boolean;
  setFinal(value: boolean): TranscribeStreamResponse;

  getReturnAudio(): boolean;
  setReturnAudio(value: boolean): TranscribeStreamResponse;

  getAudio(): Uint8Array | string;
  getAudio_asU8(): Uint8Array;
  getAudio_asB64(): string;
  setAudio(value: Uint8Array | string): TranscribeStreamResponse;

  getUtteranceStart(): boolean;
  setUtteranceStart(value: boolean): TranscribeStreamResponse;

  getAudioUuid(): string;
  setAudioUuid(value: string): TranscribeStreamResponse;

  getEndOfSpeechCandidate(): boolean;
  setEndOfSpeechCandidate(value: boolean): TranscribeStreamResponse;

  getTurnDecision(): TurnDecision | undefined;
  setTurnDecision(value?: TurnDecision): TranscribeStreamResponse;
  hasTurnDecision(): boolean;
  clearTurnDecision(): TranscribeStreamResponse;

  getProcessingMetrics(): ProcessingMetrics | undefined;
  setProcessingMetrics(value?: ProcessingMetrics): TranscribeStreamResponse;
  hasProcessingMetrics(): boolean;
  clearProcessingMetrics(): TranscribeStreamResponse;

  getConfig(): TranscribeRequestConfig | undefined;
  setConfig(value?: TranscribeRequestConfig): TranscribeStreamResponse;
  hasConfig(): boolean;
  clearConfig(): TranscribeStreamResponse;

  getOneofConfigCase(): TranscribeStreamResponse.OneofConfigCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscribeStreamResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TranscribeStreamResponse): TranscribeStreamResponse.AsObject;
  static serializeBinaryToWriter(message: TranscribeStreamResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscribeStreamResponse;
  static deserializeBinaryFromReader(message: TranscribeStreamResponse, reader: jspb.BinaryReader): TranscribeStreamResponse;
}

export namespace TranscribeStreamResponse {
  export type AsObject = {
    transcriptionsList: Array<Transcription.AsObject>;
    time: number;
    pb_final: boolean;
    returnAudio: boolean;
    audio: Uint8Array | string;
    utteranceStart: boolean;
    audioUuid: string;
    endOfSpeechCandidate: boolean;
    turnDecision?: TurnDecision.AsObject;
    processingMetrics?: ProcessingMetrics.AsObject;
    config?: TranscribeRequestConfig.AsObject;
  };

  export enum OneofConfigCase {
    ONEOF_CONFIG_NOT_SET = 0,
    CONFIG = 8,
  }
}

export class TurnDecision extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDecision.AsObject);
  getOutcome(): TurnDecision.Outcome;
  setOutcome(value: TurnDecision.Outcome): TurnDecision;

  getTurnDetector(): TurnDecision.TurnDetector;
  setTurnDetector(value: TurnDecision.TurnDetector): TurnDecision;

  getEndOfTurnProbability(): number;
  setEndOfTurnProbability(value: number): TurnDecision;
  hasEndOfTurnProbability(): boolean;
  clearEndOfTurnProbability(): TurnDecision;

  getEndOfTurnProbabilityThreshold(): number;
  setEndOfTurnProbabilityThreshold(value: number): TurnDecision;
  hasEndOfTurnProbabilityThreshold(): boolean;
  clearEndOfTurnProbabilityThreshold(): TurnDecision;

  getSilenceSeconds(): number;
  setSilenceSeconds(value: number): TurnDecision;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDecision.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDecision): TurnDecision.AsObject;
  static serializeBinaryToWriter(message: TurnDecision, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDecision;
  static deserializeBinaryFromReader(message: TurnDecision, reader: jspb.BinaryReader): TurnDecision;
}

export namespace TurnDecision {
  export type AsObject = {
    outcome: TurnDecision.Outcome;
    turnDetector: TurnDecision.TurnDetector;
    endOfTurnProbability?: number;
    endOfTurnProbabilityThreshold?: number;
    silenceSeconds: number;
  };

  export enum Outcome {
    OUTCOME_UNSPECIFIED = 0,
    OUTCOME_NOT_FINISHED = 1,
    OUTCOME_NO_VERDICT = 2,
    OUTCOME_DICTATION_GUARD = 3,
    OUTCOME_HOLD_UNCERTAIN = 4,
    OUTCOME_HOLD_MIN_DELAY = 5,
    OUTCOME_FINISHED = 6,
    OUTCOME_HOLD_ELAPSED = 7,
    OUTCOME_SILENCE_LIMIT = 8,
    OUTCOME_END_OF_SPEECH = 9,
    OUTCOME_MAX_UTTERANCE_DURATION = 10,
    OUTCOME_END_OF_STREAM = 11,
  }

  export enum TurnDetector {
    TURN_DETECTOR_UNSPECIFIED = 0,
    TURN_DETECTOR_CHAT_LLM = 1,
    TURN_DETECTOR_END_OF_UTTERANCE_LLM = 2,
    TURN_DETECTOR_ONDEWO_DE = 3,
    TURN_DETECTOR_ONDEWO_DE_FUSION = 4,
    TURN_DETECTOR_PIPECAT_SMART_TURN = 5,
  }

  export enum EndOfTurnProbabilityCase {
    _END_OF_TURN_PROBABILITY_NOT_SET = 0,
    END_OF_TURN_PROBABILITY = 3,
  }

  export enum EndOfTurnProbabilityThresholdCase {
    _END_OF_TURN_PROBABILITY_THRESHOLD_NOT_SET = 0,
    END_OF_TURN_PROBABILITY_THRESHOLD = 4,
  }
}

export class TranscribeFileRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscribeFileRequest.AsObject);
  getAudioFile(): Uint8Array | string;
  getAudioFile_asU8(): Uint8Array;
  getAudioFile_asB64(): string;
  setAudioFile(value: Uint8Array | string): TranscribeFileRequest;

  getConfig(): TranscribeRequestConfig | undefined;
  setConfig(value?: TranscribeRequestConfig): TranscribeFileRequest;
  hasConfig(): boolean;
  clearConfig(): TranscribeFileRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscribeFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TranscribeFileRequest): TranscribeFileRequest.AsObject;
  static serializeBinaryToWriter(message: TranscribeFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscribeFileRequest;
  static deserializeBinaryFromReader(message: TranscribeFileRequest, reader: jspb.BinaryReader): TranscribeFileRequest;
}

export namespace TranscribeFileRequest {
  export type AsObject = {
    audioFile: Uint8Array | string;
    config?: TranscribeRequestConfig.AsObject;
  };
}

export class TranscribeFileResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: TranscribeFileResponse.AsObject);
  getTranscriptionsList(): Array<Transcription>;
  setTranscriptionsList(value: Array<Transcription>): TranscribeFileResponse;
  clearTranscriptionsList(): TranscribeFileResponse;
  addTranscriptions(value?: Transcription, index?: number): Transcription;

  getTime(): number;
  setTime(value: number): TranscribeFileResponse;

  getAudioUuid(): string;
  setAudioUuid(value: string): TranscribeFileResponse;

  getProcessingMetrics(): ProcessingMetrics | undefined;
  setProcessingMetrics(value?: ProcessingMetrics): TranscribeFileResponse;
  hasProcessingMetrics(): boolean;
  clearProcessingMetrics(): TranscribeFileResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TranscribeFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TranscribeFileResponse): TranscribeFileResponse.AsObject;
  static serializeBinaryToWriter(message: TranscribeFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TranscribeFileResponse;
  static deserializeBinaryFromReader(message: TranscribeFileResponse, reader: jspb.BinaryReader): TranscribeFileResponse;
}

export namespace TranscribeFileResponse {
  export type AsObject = {
    transcriptionsList: Array<Transcription.AsObject>;
    time: number;
    audioUuid: string;
    processingMetrics?: ProcessingMetrics.AsObject;
  };
}

export class ProcessingMetrics extends jspb.Message {
  constructor();
  constructor(opt_data?: ProcessingMetrics.AsObject);
  getStepsList(): Array<ProcessingStep>;
  setStepsList(value: Array<ProcessingStep>): ProcessingMetrics;
  clearStepsList(): ProcessingMetrics;
  addSteps(value?: ProcessingStep, index?: number): ProcessingStep;

  getDroppedSteps(): number;
  setDroppedSteps(value: number): ProcessingMetrics;

  getAudioReceivedSeconds(): number;
  setAudioReceivedSeconds(value: number): ProcessingMetrics;

  getElapsedSeconds(): number;
  setElapsedSeconds(value: number): ProcessingMetrics;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProcessingMetrics.AsObject;
  static toObject(includeInstance: boolean, msg: ProcessingMetrics): ProcessingMetrics.AsObject;
  static serializeBinaryToWriter(message: ProcessingMetrics, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProcessingMetrics;
  static deserializeBinaryFromReader(message: ProcessingMetrics, reader: jspb.BinaryReader): ProcessingMetrics;
}

export namespace ProcessingMetrics {
  export type AsObject = {
    stepsList: Array<ProcessingStep.AsObject>;
    droppedSteps: number;
    audioReceivedSeconds: number;
    elapsedSeconds: number;
  };
}

export class ProcessingStep extends jspb.Message {
  constructor();
  constructor(opt_data?: ProcessingStep.AsObject);
  getComponent(): string;
  setComponent(value: string): ProcessingStep;

  getStep(): string;
  setStep(value: string): ProcessingStep;

  getStreamTimeSeconds(): number;
  setStreamTimeSeconds(value: number): ProcessingStep;

  getStartSeconds(): number;
  setStartSeconds(value: number): ProcessingStep;

  getDurationMs(): number;
  setDurationMs(value: number): ProcessingStep;

  getScore(): number;
  setScore(value: number): ProcessingStep;
  hasScore(): boolean;
  clearScore(): ProcessingStep;

  getThreshold(): number;
  setThreshold(value: number): ProcessingStep;
  hasThreshold(): boolean;
  clearThreshold(): ProcessingStep;

  getDecision(): string;
  setDecision(value: string): ProcessingStep;

  getDetailsMap(): jspb.Map<string, string>;
  clearDetailsMap(): ProcessingStep;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProcessingStep.AsObject;
  static toObject(includeInstance: boolean, msg: ProcessingStep): ProcessingStep.AsObject;
  static serializeBinaryToWriter(message: ProcessingStep, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProcessingStep;
  static deserializeBinaryFromReader(message: ProcessingStep, reader: jspb.BinaryReader): ProcessingStep;
}

export namespace ProcessingStep {
  export type AsObject = {
    component: string;
    step: string;
    streamTimeSeconds: number;
    startSeconds: number;
    durationMs: number;
    score?: number;
    threshold?: number;
    decision: string;
    detailsMap: Array<[string, string]>;
  };

  export enum ScoreCase {
    _SCORE_NOT_SET = 0,
    SCORE = 6,
  }

  export enum ThresholdCase {
    _THRESHOLD_NOT_SET = 0,
    THRESHOLD = 7,
  }
}

export class S2tPipelineId extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tPipelineId.AsObject);
  getId(): string;
  setId(value: string): S2tPipelineId;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tPipelineId.AsObject;
  static toObject(includeInstance: boolean, msg: S2tPipelineId): S2tPipelineId.AsObject;
  static serializeBinaryToWriter(message: S2tPipelineId, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tPipelineId;
  static deserializeBinaryFromReader(message: S2tPipelineId, reader: jspb.BinaryReader): S2tPipelineId;
}

export namespace S2tPipelineId {
  export type AsObject = {
    id: string;
  };
}

export class ListS2tPipelinesRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tPipelinesRequest.AsObject);
  getLanguagesList(): Array<string>;
  setLanguagesList(value: Array<string>): ListS2tPipelinesRequest;
  clearLanguagesList(): ListS2tPipelinesRequest;
  addLanguages(value: string, index?: number): ListS2tPipelinesRequest;

  getPipelineOwnersList(): Array<string>;
  setPipelineOwnersList(value: Array<string>): ListS2tPipelinesRequest;
  clearPipelineOwnersList(): ListS2tPipelinesRequest;
  addPipelineOwners(value: string, index?: number): ListS2tPipelinesRequest;

  getDomainsList(): Array<string>;
  setDomainsList(value: Array<string>): ListS2tPipelinesRequest;
  clearDomainsList(): ListS2tPipelinesRequest;
  addDomains(value: string, index?: number): ListS2tPipelinesRequest;

  getRegisteredOnly(): boolean;
  setRegisteredOnly(value: boolean): ListS2tPipelinesRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tPipelinesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tPipelinesRequest): ListS2tPipelinesRequest.AsObject;
  static serializeBinaryToWriter(message: ListS2tPipelinesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tPipelinesRequest;
  static deserializeBinaryFromReader(message: ListS2tPipelinesRequest, reader: jspb.BinaryReader): ListS2tPipelinesRequest;
}

export namespace ListS2tPipelinesRequest {
  export type AsObject = {
    languagesList: Array<string>;
    pipelineOwnersList: Array<string>;
    domainsList: Array<string>;
    registeredOnly: boolean;
  };
}

export class ListS2tPipelinesResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tPipelinesResponse.AsObject);
  getPipelineConfigsList(): Array<Speech2TextConfig>;
  setPipelineConfigsList(value: Array<Speech2TextConfig>): ListS2tPipelinesResponse;
  clearPipelineConfigsList(): ListS2tPipelinesResponse;
  addPipelineConfigs(value?: Speech2TextConfig, index?: number): Speech2TextConfig;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tPipelinesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tPipelinesResponse): ListS2tPipelinesResponse.AsObject;
  static serializeBinaryToWriter(message: ListS2tPipelinesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tPipelinesResponse;
  static deserializeBinaryFromReader(message: ListS2tPipelinesResponse, reader: jspb.BinaryReader): ListS2tPipelinesResponse;
}

export namespace ListS2tPipelinesResponse {
  export type AsObject = {
    pipelineConfigsList: Array<Speech2TextConfig.AsObject>;
  };
}

export class ListS2tLanguagesRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tLanguagesRequest.AsObject);
  getDomainsList(): Array<string>;
  setDomainsList(value: Array<string>): ListS2tLanguagesRequest;
  clearDomainsList(): ListS2tLanguagesRequest;
  addDomains(value: string, index?: number): ListS2tLanguagesRequest;

  getPipelineOwnersList(): Array<string>;
  setPipelineOwnersList(value: Array<string>): ListS2tLanguagesRequest;
  clearPipelineOwnersList(): ListS2tLanguagesRequest;
  addPipelineOwners(value: string, index?: number): ListS2tLanguagesRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tLanguagesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tLanguagesRequest): ListS2tLanguagesRequest.AsObject;
  static serializeBinaryToWriter(message: ListS2tLanguagesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tLanguagesRequest;
  static deserializeBinaryFromReader(message: ListS2tLanguagesRequest, reader: jspb.BinaryReader): ListS2tLanguagesRequest;
}

export namespace ListS2tLanguagesRequest {
  export type AsObject = {
    domainsList: Array<string>;
    pipelineOwnersList: Array<string>;
  };
}

export class ListS2tLanguagesResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tLanguagesResponse.AsObject);
  getLanguagesList(): Array<string>;
  setLanguagesList(value: Array<string>): ListS2tLanguagesResponse;
  clearLanguagesList(): ListS2tLanguagesResponse;
  addLanguages(value: string, index?: number): ListS2tLanguagesResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tLanguagesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tLanguagesResponse): ListS2tLanguagesResponse.AsObject;
  static serializeBinaryToWriter(message: ListS2tLanguagesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tLanguagesResponse;
  static deserializeBinaryFromReader(message: ListS2tLanguagesResponse, reader: jspb.BinaryReader): ListS2tLanguagesResponse;
}

export namespace ListS2tLanguagesResponse {
  export type AsObject = {
    languagesList: Array<string>;
  };
}

export class ListS2tDomainsRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tDomainsRequest.AsObject);
  getLanguagesList(): Array<string>;
  setLanguagesList(value: Array<string>): ListS2tDomainsRequest;
  clearLanguagesList(): ListS2tDomainsRequest;
  addLanguages(value: string, index?: number): ListS2tDomainsRequest;

  getPipelineOwnersList(): Array<string>;
  setPipelineOwnersList(value: Array<string>): ListS2tDomainsRequest;
  clearPipelineOwnersList(): ListS2tDomainsRequest;
  addPipelineOwners(value: string, index?: number): ListS2tDomainsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tDomainsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tDomainsRequest): ListS2tDomainsRequest.AsObject;
  static serializeBinaryToWriter(message: ListS2tDomainsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tDomainsRequest;
  static deserializeBinaryFromReader(message: ListS2tDomainsRequest, reader: jspb.BinaryReader): ListS2tDomainsRequest;
}

export namespace ListS2tDomainsRequest {
  export type AsObject = {
    languagesList: Array<string>;
    pipelineOwnersList: Array<string>;
  };
}

export class ListS2tDomainsResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tDomainsResponse.AsObject);
  getDomainsList(): Array<string>;
  setDomainsList(value: Array<string>): ListS2tDomainsResponse;
  clearDomainsList(): ListS2tDomainsResponse;
  addDomains(value: string, index?: number): ListS2tDomainsResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tDomainsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tDomainsResponse): ListS2tDomainsResponse.AsObject;
  static serializeBinaryToWriter(message: ListS2tDomainsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tDomainsResponse;
  static deserializeBinaryFromReader(message: ListS2tDomainsResponse, reader: jspb.BinaryReader): ListS2tDomainsResponse;
}

export namespace ListS2tDomainsResponse {
  export type AsObject = {
    domainsList: Array<string>;
  };
}

export class S2tGetServiceInfoResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tGetServiceInfoResponse.AsObject);
  getVersion(): string;
  setVersion(value: string): S2tGetServiceInfoResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tGetServiceInfoResponse.AsObject;
  static toObject(includeInstance: boolean, msg: S2tGetServiceInfoResponse): S2tGetServiceInfoResponse.AsObject;
  static serializeBinaryToWriter(message: S2tGetServiceInfoResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tGetServiceInfoResponse;
  static deserializeBinaryFromReader(message: S2tGetServiceInfoResponse, reader: jspb.BinaryReader): S2tGetServiceInfoResponse;
}

export namespace S2tGetServiceInfoResponse {
  export type AsObject = {
    version: string;
  };
}

export class Speech2TextConfig extends jspb.Message {
  constructor();
  constructor(opt_data?: Speech2TextConfig.AsObject);
  getId(): string;
  setId(value: string): Speech2TextConfig;

  getDescription(): S2tDescription | undefined;
  setDescription(value?: S2tDescription): Speech2TextConfig;
  hasDescription(): boolean;
  clearDescription(): Speech2TextConfig;

  getActive(): boolean;
  setActive(value: boolean): Speech2TextConfig;

  getInference(): S2tInference | undefined;
  setInference(value?: S2tInference): Speech2TextConfig;
  hasInference(): boolean;
  clearInference(): Speech2TextConfig;

  getStreamingServer(): StreamingServer | undefined;
  setStreamingServer(value?: StreamingServer): Speech2TextConfig;
  hasStreamingServer(): boolean;
  clearStreamingServer(): Speech2TextConfig;

  getVoiceActivityDetection(): VoiceActivityDetection | undefined;
  setVoiceActivityDetection(value?: VoiceActivityDetection): Speech2TextConfig;
  hasVoiceActivityDetection(): boolean;
  clearVoiceActivityDetection(): Speech2TextConfig;

  getPostProcessing(): PostProcessing | undefined;
  setPostProcessing(value?: PostProcessing): Speech2TextConfig;
  hasPostProcessing(): boolean;
  clearPostProcessing(): Speech2TextConfig;

  getLogging(): Logging | undefined;
  setLogging(value?: Logging): Speech2TextConfig;
  hasLogging(): boolean;
  clearLogging(): Speech2TextConfig;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Speech2TextConfig.AsObject;
  static toObject(includeInstance: boolean, msg: Speech2TextConfig): Speech2TextConfig.AsObject;
  static serializeBinaryToWriter(message: Speech2TextConfig, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Speech2TextConfig;
  static deserializeBinaryFromReader(message: Speech2TextConfig, reader: jspb.BinaryReader): Speech2TextConfig;
}

export namespace Speech2TextConfig {
  export type AsObject = {
    id: string;
    description?: S2tDescription.AsObject;
    active: boolean;
    inference?: S2tInference.AsObject;
    streamingServer?: StreamingServer.AsObject;
    voiceActivityDetection?: VoiceActivityDetection.AsObject;
    postProcessing?: PostProcessing.AsObject;
    logging?: Logging.AsObject;
  };
}

export class S2tDescription extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tDescription.AsObject);
  getLanguage(): string;
  setLanguage(value: string): S2tDescription;

  getPipelineOwner(): string;
  setPipelineOwner(value: string): S2tDescription;

  getDomain(): string;
  setDomain(value: string): S2tDescription;

  getComments(): string;
  setComments(value: string): S2tDescription;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tDescription.AsObject;
  static toObject(includeInstance: boolean, msg: S2tDescription): S2tDescription.AsObject;
  static serializeBinaryToWriter(message: S2tDescription, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tDescription;
  static deserializeBinaryFromReader(message: S2tDescription, reader: jspb.BinaryReader): S2tDescription;
}

export namespace S2tDescription {
  export type AsObject = {
    language: string;
    pipelineOwner: string;
    domain: string;
    comments: string;
  };
}

export class S2tInference extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tInference.AsObject);
  getAcousticModels(): AcousticModels | undefined;
  setAcousticModels(value?: AcousticModels): S2tInference;
  hasAcousticModels(): boolean;
  clearAcousticModels(): S2tInference;

  getLanguageModels(): LanguageModels | undefined;
  setLanguageModels(value?: LanguageModels): S2tInference;
  hasLanguageModels(): boolean;
  clearLanguageModels(): S2tInference;

  getInferenceBackend(): InferenceBackend;
  setInferenceBackend(value: InferenceBackend): S2tInference;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tInference.AsObject;
  static toObject(includeInstance: boolean, msg: S2tInference): S2tInference.AsObject;
  static serializeBinaryToWriter(message: S2tInference, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tInference;
  static deserializeBinaryFromReader(message: S2tInference, reader: jspb.BinaryReader): S2tInference;
}

export namespace S2tInference {
  export type AsObject = {
    acousticModels?: AcousticModels.AsObject;
    languageModels?: LanguageModels.AsObject;
    inferenceBackend: InferenceBackend;
  };
}

export class AcousticModels extends jspb.Message {
  constructor();
  constructor(opt_data?: AcousticModels.AsObject);
  getType(): string;
  setType(value: string): AcousticModels;

  getWav2vec(): Wav2Vec | undefined;
  setWav2vec(value?: Wav2Vec): AcousticModels;
  hasWav2vec(): boolean;
  clearWav2vec(): AcousticModels;

  getWav2vecTriton(): Wav2VecTriton | undefined;
  setWav2vecTriton(value?: Wav2VecTriton): AcousticModels;
  hasWav2vecTriton(): boolean;
  clearWav2vecTriton(): AcousticModels;

  getWhisper(): Whisper | undefined;
  setWhisper(value?: Whisper): AcousticModels;
  hasWhisper(): boolean;
  clearWhisper(): AcousticModels;

  getWhisperTriton(): WhisperTriton | undefined;
  setWhisperTriton(value?: WhisperTriton): AcousticModels;
  hasWhisperTriton(): boolean;
  clearWhisperTriton(): AcousticModels;

  getS2tCloudServiceAmazon(): S2tCloudServiceAmazon | undefined;
  setS2tCloudServiceAmazon(value?: S2tCloudServiceAmazon): AcousticModels;
  hasS2tCloudServiceAmazon(): boolean;
  clearS2tCloudServiceAmazon(): AcousticModels;

  getS2tCloudServiceDeepgram(): S2tCloudServiceDeepgram | undefined;
  setS2tCloudServiceDeepgram(value?: S2tCloudServiceDeepgram): AcousticModels;
  hasS2tCloudServiceDeepgram(): boolean;
  clearS2tCloudServiceDeepgram(): AcousticModels;

  getS2tCloudServiceGoogle(): S2tCloudServiceGoogle | undefined;
  setS2tCloudServiceGoogle(value?: S2tCloudServiceGoogle): AcousticModels;
  hasS2tCloudServiceGoogle(): boolean;
  clearS2tCloudServiceGoogle(): AcousticModels;

  getS2tCloudServiceMicrosoft(): S2tCloudServiceMicrosoft | undefined;
  setS2tCloudServiceMicrosoft(value?: S2tCloudServiceMicrosoft): AcousticModels;
  hasS2tCloudServiceMicrosoft(): boolean;
  clearS2tCloudServiceMicrosoft(): AcousticModels;

  getParakeet(): Parakeet | undefined;
  setParakeet(value?: Parakeet): AcousticModels;
  hasParakeet(): boolean;
  clearParakeet(): AcousticModels;

  getNemotronStreaming(): NemotronStreaming | undefined;
  setNemotronStreaming(value?: NemotronStreaming): AcousticModels;
  hasNemotronStreaming(): boolean;
  clearNemotronStreaming(): AcousticModels;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AcousticModels.AsObject;
  static toObject(includeInstance: boolean, msg: AcousticModels): AcousticModels.AsObject;
  static serializeBinaryToWriter(message: AcousticModels, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AcousticModels;
  static deserializeBinaryFromReader(message: AcousticModels, reader: jspb.BinaryReader): AcousticModels;
}

export namespace AcousticModels {
  export type AsObject = {
    type: string;
    wav2vec?: Wav2Vec.AsObject;
    wav2vecTriton?: Wav2VecTriton.AsObject;
    whisper?: Whisper.AsObject;
    whisperTriton?: WhisperTriton.AsObject;
    s2tCloudServiceAmazon?: S2tCloudServiceAmazon.AsObject;
    s2tCloudServiceDeepgram?: S2tCloudServiceDeepgram.AsObject;
    s2tCloudServiceGoogle?: S2tCloudServiceGoogle.AsObject;
    s2tCloudServiceMicrosoft?: S2tCloudServiceMicrosoft.AsObject;
    parakeet?: Parakeet.AsObject;
    nemotronStreaming?: NemotronStreaming.AsObject;
  };
}

export class S2tCloudServiceAmazon extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudServiceAmazon.AsObject);
  getLanguage(): string;
  setLanguage(value: string): S2tCloudServiceAmazon;

  getStreamingAvailable(): boolean;
  setStreamingAvailable(value: boolean): S2tCloudServiceAmazon;

  getEnablePartialResultsStabilization(): boolean;
  setEnablePartialResultsStabilization(value: boolean): S2tCloudServiceAmazon;

  getPartialResultsStability(): string;
  setPartialResultsStability(value: string): S2tCloudServiceAmazon;

  getLanguageModelName(): string;
  setLanguageModelName(value: string): S2tCloudServiceAmazon;

  getVocabularyName(): string;
  setVocabularyName(value: string): S2tCloudServiceAmazon;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudServiceAmazon.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudServiceAmazon): S2tCloudServiceAmazon.AsObject;
  static serializeBinaryToWriter(message: S2tCloudServiceAmazon, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudServiceAmazon;
  static deserializeBinaryFromReader(message: S2tCloudServiceAmazon, reader: jspb.BinaryReader): S2tCloudServiceAmazon;
}

export namespace S2tCloudServiceAmazon {
  export type AsObject = {
    language: string;
    streamingAvailable: boolean;
    enablePartialResultsStabilization: boolean;
    partialResultsStability: string;
    languageModelName: string;
    vocabularyName: string;
  };
}

export class S2tCloudServiceDeepgram extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudServiceDeepgram.AsObject);
  getModelName(): string;
  setModelName(value: string): S2tCloudServiceDeepgram;

  getLanguage(): string;
  setLanguage(value: string): S2tCloudServiceDeepgram;

  getPunctuate(): boolean;
  setPunctuate(value: boolean): S2tCloudServiceDeepgram;

  getSmartFormat(): boolean;
  setSmartFormat(value: boolean): S2tCloudServiceDeepgram;

  getNumerals(): boolean;
  setNumerals(value: boolean): S2tCloudServiceDeepgram;

  getMeasurements(): boolean;
  setMeasurements(value: boolean): S2tCloudServiceDeepgram;

  getDictation(): boolean;
  setDictation(value: boolean): S2tCloudServiceDeepgram;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudServiceDeepgram.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudServiceDeepgram): S2tCloudServiceDeepgram.AsObject;
  static serializeBinaryToWriter(message: S2tCloudServiceDeepgram, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudServiceDeepgram;
  static deserializeBinaryFromReader(message: S2tCloudServiceDeepgram, reader: jspb.BinaryReader): S2tCloudServiceDeepgram;
}

export namespace S2tCloudServiceDeepgram {
  export type AsObject = {
    modelName: string;
    language: string;
    punctuate: boolean;
    smartFormat: boolean;
    numerals: boolean;
    measurements: boolean;
    dictation: boolean;
  };
}

export class S2tCloudServiceGoogle extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudServiceGoogle.AsObject);
  getModelName(): string;
  setModelName(value: string): S2tCloudServiceGoogle;

  getLanguage(): string;
  setLanguage(value: string): S2tCloudServiceGoogle;

  getEnableAutomaticPunctuation(): boolean;
  setEnableAutomaticPunctuation(value: boolean): S2tCloudServiceGoogle;

  getEnableWordTimeOffsets(): boolean;
  setEnableWordTimeOffsets(value: boolean): S2tCloudServiceGoogle;

  getEnableWordConfidence(): boolean;
  setEnableWordConfidence(value: boolean): S2tCloudServiceGoogle;

  getTranscriptNormalization(): boolean;
  setTranscriptNormalization(value: boolean): S2tCloudServiceGoogle;

  getMaxAlternatives(): number;
  setMaxAlternatives(value: number): S2tCloudServiceGoogle;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudServiceGoogle.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudServiceGoogle): S2tCloudServiceGoogle.AsObject;
  static serializeBinaryToWriter(message: S2tCloudServiceGoogle, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudServiceGoogle;
  static deserializeBinaryFromReader(message: S2tCloudServiceGoogle, reader: jspb.BinaryReader): S2tCloudServiceGoogle;
}

export namespace S2tCloudServiceGoogle {
  export type AsObject = {
    modelName: string;
    language: string;
    enableAutomaticPunctuation: boolean;
    enableWordTimeOffsets: boolean;
    enableWordConfidence: boolean;
    transcriptNormalization: boolean;
    maxAlternatives: number;
  };
}

export class S2tCloudServiceMicrosoft extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tCloudServiceMicrosoft.AsObject);
  getLanguage(): string;
  setLanguage(value: string): S2tCloudServiceMicrosoft;

  getUseFastTranscriptionApi(): boolean;
  setUseFastTranscriptionApi(value: boolean): S2tCloudServiceMicrosoft;

  getUseDetailedOutputFormat(): boolean;
  setUseDetailedOutputFormat(value: boolean): S2tCloudServiceMicrosoft;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tCloudServiceMicrosoft.AsObject;
  static toObject(includeInstance: boolean, msg: S2tCloudServiceMicrosoft): S2tCloudServiceMicrosoft.AsObject;
  static serializeBinaryToWriter(message: S2tCloudServiceMicrosoft, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tCloudServiceMicrosoft;
  static deserializeBinaryFromReader(message: S2tCloudServiceMicrosoft, reader: jspb.BinaryReader): S2tCloudServiceMicrosoft;
}

export namespace S2tCloudServiceMicrosoft {
  export type AsObject = {
    language: string;
    useFastTranscriptionApi: boolean;
    useDetailedOutputFormat: boolean;
  };
}

export class Whisper extends jspb.Message {
  constructor();
  constructor(opt_data?: Whisper.AsObject);
  getModelPath(): string;
  setModelPath(value: string): Whisper;

  getUseGpu(): boolean;
  setUseGpu(value: boolean): Whisper;

  getLanguage(): string;
  setLanguage(value: string): Whisper;

  getTask(): string;
  setTask(value: string): Whisper;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Whisper.AsObject;
  static toObject(includeInstance: boolean, msg: Whisper): Whisper.AsObject;
  static serializeBinaryToWriter(message: Whisper, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Whisper;
  static deserializeBinaryFromReader(message: Whisper, reader: jspb.BinaryReader): Whisper;
}

export namespace Whisper {
  export type AsObject = {
    modelPath: string;
    useGpu: boolean;
    language: string;
    task: string;
  };
}

export class WhisperTriton extends jspb.Message {
  constructor();
  constructor(opt_data?: WhisperTriton.AsObject);
  getProcessorPath(): string;
  setProcessorPath(value: string): WhisperTriton;

  getTritonModelName(): string;
  setTritonModelName(value: string): WhisperTriton;

  getTritonModelVersion(): string;
  setTritonModelVersion(value: string): WhisperTriton;

  getCheckStatusTimeout(): number;
  setCheckStatusTimeout(value: number): WhisperTriton;

  getLanguage(): string;
  setLanguage(value: string): WhisperTriton;

  getTask(): string;
  setTask(value: string): WhisperTriton;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): WhisperTriton;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): WhisperTriton;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): WhisperTriton.AsObject;
  static toObject(includeInstance: boolean, msg: WhisperTriton): WhisperTriton.AsObject;
  static serializeBinaryToWriter(message: WhisperTriton, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): WhisperTriton;
  static deserializeBinaryFromReader(message: WhisperTriton, reader: jspb.BinaryReader): WhisperTriton;
}

export namespace WhisperTriton {
  export type AsObject = {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: number;
    language: string;
    task: string;
    tritonServerHost: string;
    tritonServerPort: number;
  };
}

export class Wav2Vec extends jspb.Message {
  constructor();
  constructor(opt_data?: Wav2Vec.AsObject);
  getModelPath(): string;
  setModelPath(value: string): Wav2Vec;

  getUseGpu(): boolean;
  setUseGpu(value: boolean): Wav2Vec;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Wav2Vec.AsObject;
  static toObject(includeInstance: boolean, msg: Wav2Vec): Wav2Vec.AsObject;
  static serializeBinaryToWriter(message: Wav2Vec, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Wav2Vec;
  static deserializeBinaryFromReader(message: Wav2Vec, reader: jspb.BinaryReader): Wav2Vec;
}

export namespace Wav2Vec {
  export type AsObject = {
    modelPath: string;
    useGpu: boolean;
  };
}

export class Wav2VecTriton extends jspb.Message {
  constructor();
  constructor(opt_data?: Wav2VecTriton.AsObject);
  getProcessorPath(): string;
  setProcessorPath(value: string): Wav2VecTriton;

  getTritonModelName(): string;
  setTritonModelName(value: string): Wav2VecTriton;

  getTritonModelVersion(): string;
  setTritonModelVersion(value: string): Wav2VecTriton;

  getCheckStatusTimeout(): number;
  setCheckStatusTimeout(value: number): Wav2VecTriton;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): Wav2VecTriton;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): Wav2VecTriton;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Wav2VecTriton.AsObject;
  static toObject(includeInstance: boolean, msg: Wav2VecTriton): Wav2VecTriton.AsObject;
  static serializeBinaryToWriter(message: Wav2VecTriton, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Wav2VecTriton;
  static deserializeBinaryFromReader(message: Wav2VecTriton, reader: jspb.BinaryReader): Wav2VecTriton;
}

export namespace Wav2VecTriton {
  export type AsObject = {
    processorPath: string;
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: number;
    tritonServerHost: string;
    tritonServerPort: number;
  };
}

export class Parakeet extends jspb.Message {
  constructor();
  constructor(opt_data?: Parakeet.AsObject);
  getTritonModelName(): string;
  setTritonModelName(value: string): Parakeet;

  getTritonModelVersion(): string;
  setTritonModelVersion(value: string): Parakeet;

  getCheckStatusTimeout(): number;
  setCheckStatusTimeout(value: number): Parakeet;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): Parakeet;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): Parakeet;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Parakeet.AsObject;
  static toObject(includeInstance: boolean, msg: Parakeet): Parakeet.AsObject;
  static serializeBinaryToWriter(message: Parakeet, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Parakeet;
  static deserializeBinaryFromReader(message: Parakeet, reader: jspb.BinaryReader): Parakeet;
}

export namespace Parakeet {
  export type AsObject = {
    tritonModelName: string;
    tritonModelVersion: string;
    checkStatusTimeout: number;
    tritonServerHost: string;
    tritonServerPort: number;
  };
}

export class NemotronStreaming extends jspb.Message {
  constructor();
  constructor(opt_data?: NemotronStreaming.AsObject);
  getTritonModelName(): string;
  setTritonModelName(value: string): NemotronStreaming;

  getTritonModelVersion(): string;
  setTritonModelVersion(value: string): NemotronStreaming;
  hasTritonModelVersion(): boolean;
  clearTritonModelVersion(): NemotronStreaming;

  getOfflineTritonModelName(): string;
  setOfflineTritonModelName(value: string): NemotronStreaming;

  getOfflineTritonModelVersion(): string;
  setOfflineTritonModelVersion(value: string): NemotronStreaming;
  hasOfflineTritonModelVersion(): boolean;
  clearOfflineTritonModelVersion(): NemotronStreaming;

  getCheckStatusTimeout(): number;
  setCheckStatusTimeout(value: number): NemotronStreaming;
  hasCheckStatusTimeout(): boolean;
  clearCheckStatusTimeout(): NemotronStreaming;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): NemotronStreaming;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): NemotronStreaming;
  hasTritonServerPort(): boolean;
  clearTritonServerPort(): NemotronStreaming;

  getLanguage(): string;
  setLanguage(value: string): NemotronStreaming;
  hasLanguage(): boolean;
  clearLanguage(): NemotronStreaming;

  getLookahead(): number;
  setLookahead(value: number): NemotronStreaming;
  hasLookahead(): boolean;
  clearLookahead(): NemotronStreaming;

  getWordTiming(): string;
  setWordTiming(value: string): NemotronStreaming;
  hasWordTiming(): boolean;
  clearWordTiming(): NemotronStreaming;

  getFinalFromOffline(): boolean;
  setFinalFromOffline(value: boolean): NemotronStreaming;

  getApplyTranscribeNotFinalPeriod(): boolean;
  setApplyTranscribeNotFinalPeriod(value: boolean): NemotronStreaming;

  getRequestTimeoutSeconds(): number;
  setRequestTimeoutSeconds(value: number): NemotronStreaming;
  hasRequestTimeoutSeconds(): boolean;
  clearRequestTimeoutSeconds(): NemotronStreaming;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): NemotronStreaming.AsObject;
  static toObject(includeInstance: boolean, msg: NemotronStreaming): NemotronStreaming.AsObject;
  static serializeBinaryToWriter(message: NemotronStreaming, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): NemotronStreaming;
  static deserializeBinaryFromReader(message: NemotronStreaming, reader: jspb.BinaryReader): NemotronStreaming;
}

export namespace NemotronStreaming {
  export type AsObject = {
    tritonModelName: string;
    tritonModelVersion?: string;
    offlineTritonModelName: string;
    offlineTritonModelVersion?: string;
    checkStatusTimeout?: number;
    tritonServerHost: string;
    tritonServerPort?: number;
    language?: string;
    lookahead?: number;
    wordTiming?: string;
    finalFromOffline: boolean;
    applyTranscribeNotFinalPeriod: boolean;
    requestTimeoutSeconds?: number;
  };

  export enum TritonModelVersionCase {
    _TRITON_MODEL_VERSION_NOT_SET = 0,
    TRITON_MODEL_VERSION = 2,
  }

  export enum OfflineTritonModelVersionCase {
    _OFFLINE_TRITON_MODEL_VERSION_NOT_SET = 0,
    OFFLINE_TRITON_MODEL_VERSION = 4,
  }

  export enum CheckStatusTimeoutCase {
    _CHECK_STATUS_TIMEOUT_NOT_SET = 0,
    CHECK_STATUS_TIMEOUT = 5,
  }

  export enum TritonServerPortCase {
    _TRITON_SERVER_PORT_NOT_SET = 0,
    TRITON_SERVER_PORT = 7,
  }

  export enum LanguageCase {
    _LANGUAGE_NOT_SET = 0,
    LANGUAGE = 8,
  }

  export enum LookaheadCase {
    _LOOKAHEAD_NOT_SET = 0,
    LOOKAHEAD = 9,
  }

  export enum WordTimingCase {
    _WORD_TIMING_NOT_SET = 0,
    WORD_TIMING = 10,
  }

  export enum RequestTimeoutSecondsCase {
    _REQUEST_TIMEOUT_SECONDS_NOT_SET = 0,
    REQUEST_TIMEOUT_SECONDS = 13,
  }
}

export class PtFiles extends jspb.Message {
  constructor();
  constructor(opt_data?: PtFiles.AsObject);
  getPath(): string;
  setPath(value: string): PtFiles;

  getStep(): string;
  setStep(value: string): PtFiles;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PtFiles.AsObject;
  static toObject(includeInstance: boolean, msg: PtFiles): PtFiles.AsObject;
  static serializeBinaryToWriter(message: PtFiles, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PtFiles;
  static deserializeBinaryFromReader(message: PtFiles, reader: jspb.BinaryReader): PtFiles;
}

export namespace PtFiles {
  export type AsObject = {
    path: string;
    step: string;
  };
}

export class CkptFile extends jspb.Message {
  constructor();
  constructor(opt_data?: CkptFile.AsObject);
  getPath(): string;
  setPath(value: string): CkptFile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CkptFile.AsObject;
  static toObject(includeInstance: boolean, msg: CkptFile): CkptFile.AsObject;
  static serializeBinaryToWriter(message: CkptFile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CkptFile;
  static deserializeBinaryFromReader(message: CkptFile, reader: jspb.BinaryReader): CkptFile;
}

export namespace CkptFile {
  export type AsObject = {
    path: string;
  };
}

export class LanguageModels extends jspb.Message {
  constructor();
  constructor(opt_data?: LanguageModels.AsObject);
  getPath(): string;
  setPath(value: string): LanguageModels;

  getBeamSize(): number;
  setBeamSize(value: number): LanguageModels;

  getDefaultLm(): string;
  setDefaultLm(value: string): LanguageModels;

  getBeamSearchScorerAlpha(): number;
  setBeamSearchScorerAlpha(value: number): LanguageModels;

  getBeamSearchScorerBeta(): number;
  setBeamSearchScorerBeta(value: number): LanguageModels;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LanguageModels.AsObject;
  static toObject(includeInstance: boolean, msg: LanguageModels): LanguageModels.AsObject;
  static serializeBinaryToWriter(message: LanguageModels, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LanguageModels;
  static deserializeBinaryFromReader(message: LanguageModels, reader: jspb.BinaryReader): LanguageModels;
}

export namespace LanguageModels {
  export type AsObject = {
    path: string;
    beamSize: number;
    defaultLm: string;
    beamSearchScorerAlpha: number;
    beamSearchScorerBeta: number;
  };
}

export class StreamingServer extends jspb.Message {
  constructor();
  constructor(opt_data?: StreamingServer.AsObject);
  getHost(): string;
  setHost(value: string): StreamingServer;

  getPort(): number;
  setPort(value: number): StreamingServer;

  getOutputStyle(): string;
  setOutputStyle(value: string): StreamingServer;

  getStreamingSpeechRecognition(): StreamingSpeechRecognition | undefined;
  setStreamingSpeechRecognition(value?: StreamingSpeechRecognition): StreamingServer;
  hasStreamingSpeechRecognition(): boolean;
  clearStreamingSpeechRecognition(): StreamingServer;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StreamingServer.AsObject;
  static toObject(includeInstance: boolean, msg: StreamingServer): StreamingServer.AsObject;
  static serializeBinaryToWriter(message: StreamingServer, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StreamingServer;
  static deserializeBinaryFromReader(message: StreamingServer, reader: jspb.BinaryReader): StreamingServer;
}

export namespace StreamingServer {
  export type AsObject = {
    host: string;
    port: number;
    outputStyle: string;
    streamingSpeechRecognition?: StreamingSpeechRecognition.AsObject;
  };
}

export class StreamingSpeechRecognition extends jspb.Message {
  constructor();
  constructor(opt_data?: StreamingSpeechRecognition.AsObject);
  getTranscribeNotFinal(): boolean;
  setTranscribeNotFinal(value: boolean): StreamingSpeechRecognition;
  hasTranscribeNotFinal(): boolean;
  clearTranscribeNotFinal(): StreamingSpeechRecognition;

  getDecodingMethod(): string;
  setDecodingMethod(value: string): StreamingSpeechRecognition;

  getSamplingRate(): number;
  setSamplingRate(value: number): StreamingSpeechRecognition;

  getMinAudioChunkSize(): number;
  setMinAudioChunkSize(value: number): StreamingSpeechRecognition;

  getNextChunkTimeout(): number;
  setNextChunkTimeout(value: number): StreamingSpeechRecognition;

  getTurnDetection(): TurnDetectionOptions | undefined;
  setTurnDetection(value?: TurnDetectionOptions): StreamingSpeechRecognition;
  hasTurnDetection(): boolean;
  clearTurnDetection(): StreamingSpeechRecognition;

  getTranscribeNotFinalPeriodSeconds(): number;
  setTranscribeNotFinalPeriodSeconds(value: number): StreamingSpeechRecognition;
  hasTranscribeNotFinalPeriodSeconds(): boolean;
  clearTranscribeNotFinalPeriodSeconds(): StreamingSpeechRecognition;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StreamingSpeechRecognition.AsObject;
  static toObject(includeInstance: boolean, msg: StreamingSpeechRecognition): StreamingSpeechRecognition.AsObject;
  static serializeBinaryToWriter(message: StreamingSpeechRecognition, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StreamingSpeechRecognition;
  static deserializeBinaryFromReader(message: StreamingSpeechRecognition, reader: jspb.BinaryReader): StreamingSpeechRecognition;
}

export namespace StreamingSpeechRecognition {
  export type AsObject = {
    transcribeNotFinal?: boolean;
    decodingMethod: string;
    samplingRate: number;
    minAudioChunkSize: number;
    nextChunkTimeout: number;
    turnDetection?: TurnDetectionOptions.AsObject;
    transcribeNotFinalPeriodSeconds?: number;
  };

  export enum TranscribeNotFinalCase {
    _TRANSCRIBE_NOT_FINAL_NOT_SET = 0,
    TRANSCRIBE_NOT_FINAL = 1,
  }

  export enum TranscribeNotFinalPeriodSecondsCase {
    _TRANSCRIBE_NOT_FINAL_PERIOD_SECONDS_NOT_SET = 0,
    TRANSCRIBE_NOT_FINAL_PERIOD_SECONDS = 7,
  }
}

export class TurnDetectionOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): TurnDetectionOptions;
  hasActive(): boolean;
  clearActive(): TurnDetectionOptions;

  getFullUtteranceDeployment(): boolean;
  setFullUtteranceDeployment(value: boolean): TurnDetectionOptions;
  hasFullUtteranceDeployment(): boolean;
  clearFullUtteranceDeployment(): TurnDetectionOptions;

  getTurnDetectionSystemPrompt(): string;
  setTurnDetectionSystemPrompt(value: string): TurnDetectionOptions;
  hasTurnDetectionSystemPrompt(): boolean;
  clearTurnDetectionSystemPrompt(): TurnDetectionOptions;

  getTurnDetectionUserPrompt(): string;
  setTurnDetectionUserPrompt(value: string): TurnDetectionOptions;
  hasTurnDetectionUserPrompt(): boolean;
  clearTurnDetectionUserPrompt(): TurnDetectionOptions;

  getTurnDetectionLlmOpenaiOptions(): OpenaiLlmOptions | undefined;
  setTurnDetectionLlmOpenaiOptions(value?: OpenaiLlmOptions): TurnDetectionOptions;
  hasTurnDetectionLlmOpenaiOptions(): boolean;
  clearTurnDetectionLlmOpenaiOptions(): TurnDetectionOptions;

  getIncompleteMaxSilenceSeconds(): number;
  setIncompleteMaxSilenceSeconds(value: number): TurnDetectionOptions;
  hasIncompleteMaxSilenceSeconds(): boolean;
  clearIncompleteMaxSilenceSeconds(): TurnDetectionOptions;

  getTurnDetectionConversationContext(): TurnDetectionConversationContext | undefined;
  setTurnDetectionConversationContext(value?: TurnDetectionConversationContext): TurnDetectionOptions;
  hasTurnDetectionConversationContext(): boolean;
  clearTurnDetectionConversationContext(): TurnDetectionOptions;

  getTurnDetectionChatLlmOptions(): TurnDetectionChatLlmOptions | undefined;
  setTurnDetectionChatLlmOptions(value?: TurnDetectionChatLlmOptions): TurnDetectionOptions;
  hasTurnDetectionChatLlmOptions(): boolean;
  clearTurnDetectionChatLlmOptions(): TurnDetectionOptions;

  getTurnDetectionEndOfUtteranceLlmOptions(): TurnDetectionEndOfUtteranceLlmOptions | undefined;
  setTurnDetectionEndOfUtteranceLlmOptions(value?: TurnDetectionEndOfUtteranceLlmOptions): TurnDetectionOptions;
  hasTurnDetectionEndOfUtteranceLlmOptions(): boolean;
  clearTurnDetectionEndOfUtteranceLlmOptions(): TurnDetectionOptions;

  getTurnDetectionOndewoDeOptions(): TurnDetectionOndewoDeOptions | undefined;
  setTurnDetectionOndewoDeOptions(value?: TurnDetectionOndewoDeOptions): TurnDetectionOptions;
  hasTurnDetectionOndewoDeOptions(): boolean;
  clearTurnDetectionOndewoDeOptions(): TurnDetectionOptions;

  getTurnDetectionOndewoDeFusionOptions(): TurnDetectionOndewoDeFusionOptions | undefined;
  setTurnDetectionOndewoDeFusionOptions(value?: TurnDetectionOndewoDeFusionOptions): TurnDetectionOptions;
  hasTurnDetectionOndewoDeFusionOptions(): boolean;
  clearTurnDetectionOndewoDeFusionOptions(): TurnDetectionOptions;

  getTurnDetectionPipecatSmartTurnOptions(): TurnDetectionPipecatSmartTurnOptions | undefined;
  setTurnDetectionPipecatSmartTurnOptions(value?: TurnDetectionPipecatSmartTurnOptions): TurnDetectionOptions;
  hasTurnDetectionPipecatSmartTurnOptions(): boolean;
  clearTurnDetectionPipecatSmartTurnOptions(): TurnDetectionOptions;

  getOneofTurnDetectorCase(): TurnDetectionOptions.OneofTurnDetectorCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionOptions): TurnDetectionOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionOptions;
  static deserializeBinaryFromReader(message: TurnDetectionOptions, reader: jspb.BinaryReader): TurnDetectionOptions;
}

export namespace TurnDetectionOptions {
  export type AsObject = {
    active?: boolean;
    fullUtteranceDeployment?: boolean;
    turnDetectionSystemPrompt?: string;
    turnDetectionUserPrompt?: string;
    turnDetectionLlmOpenaiOptions?: OpenaiLlmOptions.AsObject;
    incompleteMaxSilenceSeconds?: number;
    turnDetectionConversationContext?: TurnDetectionConversationContext.AsObject;
    turnDetectionChatLlmOptions?: TurnDetectionChatLlmOptions.AsObject;
    turnDetectionEndOfUtteranceLlmOptions?: TurnDetectionEndOfUtteranceLlmOptions.AsObject;
    turnDetectionOndewoDeOptions?: TurnDetectionOndewoDeOptions.AsObject;
    turnDetectionOndewoDeFusionOptions?: TurnDetectionOndewoDeFusionOptions.AsObject;
    turnDetectionPipecatSmartTurnOptions?: TurnDetectionPipecatSmartTurnOptions.AsObject;
  };

  export enum OneofTurnDetectorCase {
    ONEOF_TURN_DETECTOR_NOT_SET = 0,
    TURN_DETECTION_CHAT_LLM_OPTIONS = 8,
    TURN_DETECTION_END_OF_UTTERANCE_LLM_OPTIONS = 9,
    TURN_DETECTION_ONDEWO_DE_OPTIONS = 10,
    TURN_DETECTION_ONDEWO_DE_FUSION_OPTIONS = 11,
    TURN_DETECTION_PIPECAT_SMART_TURN_OPTIONS = 12,
  }

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum FullUtteranceDeploymentCase {
    _FULL_UTTERANCE_DEPLOYMENT_NOT_SET = 0,
    FULL_UTTERANCE_DEPLOYMENT = 2,
  }

  export enum TurnDetectionSystemPromptCase {
    _TURN_DETECTION_SYSTEM_PROMPT_NOT_SET = 0,
    TURN_DETECTION_SYSTEM_PROMPT = 3,
  }

  export enum TurnDetectionUserPromptCase {
    _TURN_DETECTION_USER_PROMPT_NOT_SET = 0,
    TURN_DETECTION_USER_PROMPT = 4,
  }

  export enum TurnDetectionLlmOpenaiOptionsCase {
    _TURN_DETECTION_LLM_OPENAI_OPTIONS_NOT_SET = 0,
    TURN_DETECTION_LLM_OPENAI_OPTIONS = 5,
  }

  export enum IncompleteMaxSilenceSecondsCase {
    _INCOMPLETE_MAX_SILENCE_SECONDS_NOT_SET = 0,
    INCOMPLETE_MAX_SILENCE_SECONDS = 6,
  }

  export enum TurnDetectionConversationContextCase {
    _TURN_DETECTION_CONVERSATION_CONTEXT_NOT_SET = 0,
    TURN_DETECTION_CONVERSATION_CONTEXT = 7,
  }
}

export class TurnDetectionChatLlmOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionChatLlmOptions.AsObject);
  getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
  setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionChatLlmOptions;
  hasOpenaiLlmOptions(): boolean;
  clearOpenaiLlmOptions(): TurnDetectionChatLlmOptions;

  getSystemPrompt(): string;
  setSystemPrompt(value: string): TurnDetectionChatLlmOptions;
  hasSystemPrompt(): boolean;
  clearSystemPrompt(): TurnDetectionChatLlmOptions;

  getUserPrompt(): string;
  setUserPrompt(value: string): TurnDetectionChatLlmOptions;
  hasUserPrompt(): boolean;
  clearUserPrompt(): TurnDetectionChatLlmOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionChatLlmOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionChatLlmOptions): TurnDetectionChatLlmOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionChatLlmOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionChatLlmOptions;
  static deserializeBinaryFromReader(message: TurnDetectionChatLlmOptions, reader: jspb.BinaryReader): TurnDetectionChatLlmOptions;
}

export namespace TurnDetectionChatLlmOptions {
  export type AsObject = {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    systemPrompt?: string;
    userPrompt?: string;
  };

  export enum OpenaiLlmOptionsCase {
    _OPENAI_LLM_OPTIONS_NOT_SET = 0,
    OPENAI_LLM_OPTIONS = 1,
  }

  export enum SystemPromptCase {
    _SYSTEM_PROMPT_NOT_SET = 0,
    SYSTEM_PROMPT = 2,
  }

  export enum UserPromptCase {
    _USER_PROMPT_NOT_SET = 0,
    USER_PROMPT = 3,
  }
}

export class TurnDetectionEndOfUtteranceLlmOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionEndOfUtteranceLlmOptions.AsObject);
  getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
  setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionEndOfUtteranceLlmOptions;
  hasOpenaiLlmOptions(): boolean;
  clearOpenaiLlmOptions(): TurnDetectionEndOfUtteranceLlmOptions;

  getEndOfTurnProbabilityThreshold(): number;
  setEndOfTurnProbabilityThreshold(value: number): TurnDetectionEndOfUtteranceLlmOptions;
  hasEndOfTurnProbabilityThreshold(): boolean;
  clearEndOfTurnProbabilityThreshold(): TurnDetectionEndOfUtteranceLlmOptions;

  getTurnDetectionHoldBands(): TurnDetectionHoldBands | undefined;
  setTurnDetectionHoldBands(value?: TurnDetectionHoldBands): TurnDetectionEndOfUtteranceLlmOptions;
  hasTurnDetectionHoldBands(): boolean;
  clearTurnDetectionHoldBands(): TurnDetectionEndOfUtteranceLlmOptions;

  getUncertainMinWords(): number;
  setUncertainMinWords(value: number): TurnDetectionEndOfUtteranceLlmOptions;
  hasUncertainMinWords(): boolean;
  clearUncertainMinWords(): TurnDetectionEndOfUtteranceLlmOptions;

  getExactProbability(): boolean;
  setExactProbability(value: boolean): TurnDetectionEndOfUtteranceLlmOptions;
  hasExactProbability(): boolean;
  clearExactProbability(): TurnDetectionEndOfUtteranceLlmOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionEndOfUtteranceLlmOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionEndOfUtteranceLlmOptions): TurnDetectionEndOfUtteranceLlmOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionEndOfUtteranceLlmOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionEndOfUtteranceLlmOptions;
  static deserializeBinaryFromReader(message: TurnDetectionEndOfUtteranceLlmOptions, reader: jspb.BinaryReader): TurnDetectionEndOfUtteranceLlmOptions;
}

export namespace TurnDetectionEndOfUtteranceLlmOptions {
  export type AsObject = {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold?: number;
    turnDetectionHoldBands?: TurnDetectionHoldBands.AsObject;
    uncertainMinWords?: number;
    exactProbability?: boolean;
  };

  export enum OpenaiLlmOptionsCase {
    _OPENAI_LLM_OPTIONS_NOT_SET = 0,
    OPENAI_LLM_OPTIONS = 1,
  }

  export enum EndOfTurnProbabilityThresholdCase {
    _END_OF_TURN_PROBABILITY_THRESHOLD_NOT_SET = 0,
    END_OF_TURN_PROBABILITY_THRESHOLD = 2,
  }

  export enum TurnDetectionHoldBandsCase {
    _TURN_DETECTION_HOLD_BANDS_NOT_SET = 0,
    TURN_DETECTION_HOLD_BANDS = 3,
  }

  export enum UncertainMinWordsCase {
    _UNCERTAIN_MIN_WORDS_NOT_SET = 0,
    UNCERTAIN_MIN_WORDS = 4,
  }

  export enum ExactProbabilityCase {
    _EXACT_PROBABILITY_NOT_SET = 0,
    EXACT_PROBABILITY = 5,
  }
}

export class TurnDetectionOndewoDeOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionOndewoDeOptions.AsObject);
  getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
  setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionOndewoDeOptions;
  hasOpenaiLlmOptions(): boolean;
  clearOpenaiLlmOptions(): TurnDetectionOndewoDeOptions;

  getEndOfTurnProbabilityThreshold(): number;
  setEndOfTurnProbabilityThreshold(value: number): TurnDetectionOndewoDeOptions;
  hasEndOfTurnProbabilityThreshold(): boolean;
  clearEndOfTurnProbabilityThreshold(): TurnDetectionOndewoDeOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionOndewoDeOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionOndewoDeOptions): TurnDetectionOndewoDeOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionOndewoDeOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionOndewoDeOptions;
  static deserializeBinaryFromReader(message: TurnDetectionOndewoDeOptions, reader: jspb.BinaryReader): TurnDetectionOndewoDeOptions;
}

export namespace TurnDetectionOndewoDeOptions {
  export type AsObject = {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold?: number;
  };

  export enum OpenaiLlmOptionsCase {
    _OPENAI_LLM_OPTIONS_NOT_SET = 0,
    OPENAI_LLM_OPTIONS = 1,
  }

  export enum EndOfTurnProbabilityThresholdCase {
    _END_OF_TURN_PROBABILITY_THRESHOLD_NOT_SET = 0,
    END_OF_TURN_PROBABILITY_THRESHOLD = 2,
  }
}

export class TurnDetectionOndewoDeFusionOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionOndewoDeFusionOptions.AsObject);
  getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
  setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionOndewoDeFusionOptions;
  hasOpenaiLlmOptions(): boolean;
  clearOpenaiLlmOptions(): TurnDetectionOndewoDeFusionOptions;

  getEndOfTurnProbabilityThreshold(): number;
  setEndOfTurnProbabilityThreshold(value: number): TurnDetectionOndewoDeFusionOptions;
  hasEndOfTurnProbabilityThreshold(): boolean;
  clearEndOfTurnProbabilityThreshold(): TurnDetectionOndewoDeFusionOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionOndewoDeFusionOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionOndewoDeFusionOptions): TurnDetectionOndewoDeFusionOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionOndewoDeFusionOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionOndewoDeFusionOptions;
  static deserializeBinaryFromReader(message: TurnDetectionOndewoDeFusionOptions, reader: jspb.BinaryReader): TurnDetectionOndewoDeFusionOptions;
}

export namespace TurnDetectionOndewoDeFusionOptions {
  export type AsObject = {
    openaiLlmOptions?: OpenaiLlmOptions.AsObject;
    endOfTurnProbabilityThreshold?: number;
  };

  export enum OpenaiLlmOptionsCase {
    _OPENAI_LLM_OPTIONS_NOT_SET = 0,
    OPENAI_LLM_OPTIONS = 1,
  }

  export enum EndOfTurnProbabilityThresholdCase {
    _END_OF_TURN_PROBABILITY_THRESHOLD_NOT_SET = 0,
    END_OF_TURN_PROBABILITY_THRESHOLD = 2,
  }
}

export class TurnDetectionPipecatSmartTurnOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionPipecatSmartTurnOptions.AsObject);
  getModelName(): string;
  setModelName(value: string): TurnDetectionPipecatSmartTurnOptions;
  hasModelName(): boolean;
  clearModelName(): TurnDetectionPipecatSmartTurnOptions;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): TurnDetectionPipecatSmartTurnOptions;
  hasTritonServerHost(): boolean;
  clearTritonServerHost(): TurnDetectionPipecatSmartTurnOptions;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): TurnDetectionPipecatSmartTurnOptions;
  hasTritonServerPort(): boolean;
  clearTritonServerPort(): TurnDetectionPipecatSmartTurnOptions;

  getMaxAudioSeconds(): number;
  setMaxAudioSeconds(value: number): TurnDetectionPipecatSmartTurnOptions;
  hasMaxAudioSeconds(): boolean;
  clearMaxAudioSeconds(): TurnDetectionPipecatSmartTurnOptions;

  getTimeoutSeconds(): number;
  setTimeoutSeconds(value: number): TurnDetectionPipecatSmartTurnOptions;
  hasTimeoutSeconds(): boolean;
  clearTimeoutSeconds(): TurnDetectionPipecatSmartTurnOptions;

  getEndOfTurnProbabilityThreshold(): number;
  setEndOfTurnProbabilityThreshold(value: number): TurnDetectionPipecatSmartTurnOptions;
  hasEndOfTurnProbabilityThreshold(): boolean;
  clearEndOfTurnProbabilityThreshold(): TurnDetectionPipecatSmartTurnOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionPipecatSmartTurnOptions.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionPipecatSmartTurnOptions): TurnDetectionPipecatSmartTurnOptions.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionPipecatSmartTurnOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionPipecatSmartTurnOptions;
  static deserializeBinaryFromReader(message: TurnDetectionPipecatSmartTurnOptions, reader: jspb.BinaryReader): TurnDetectionPipecatSmartTurnOptions;
}

export namespace TurnDetectionPipecatSmartTurnOptions {
  export type AsObject = {
    modelName?: string;
    tritonServerHost?: string;
    tritonServerPort?: number;
    maxAudioSeconds?: number;
    timeoutSeconds?: number;
    endOfTurnProbabilityThreshold?: number;
  };

  export enum ModelNameCase {
    _MODEL_NAME_NOT_SET = 0,
    MODEL_NAME = 1,
  }

  export enum TritonServerHostCase {
    _TRITON_SERVER_HOST_NOT_SET = 0,
    TRITON_SERVER_HOST = 2,
  }

  export enum TritonServerPortCase {
    _TRITON_SERVER_PORT_NOT_SET = 0,
    TRITON_SERVER_PORT = 3,
  }

  export enum MaxAudioSecondsCase {
    _MAX_AUDIO_SECONDS_NOT_SET = 0,
    MAX_AUDIO_SECONDS = 4,
  }

  export enum TimeoutSecondsCase {
    _TIMEOUT_SECONDS_NOT_SET = 0,
    TIMEOUT_SECONDS = 5,
  }

  export enum EndOfTurnProbabilityThresholdCase {
    _END_OF_TURN_PROBABILITY_THRESHOLD_NOT_SET = 0,
    END_OF_TURN_PROBABILITY_THRESHOLD = 6,
  }
}

export class TurnDetectionConversationContext extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionConversationContext.AsObject);
  getTurnDetectionContextTurnsList(): Array<TurnDetectionContextTurn>;
  setTurnDetectionContextTurnsList(value: Array<TurnDetectionContextTurn>): TurnDetectionConversationContext;
  clearTurnDetectionContextTurnsList(): TurnDetectionConversationContext;
  addTurnDetectionContextTurns(value?: TurnDetectionContextTurn, index?: number): TurnDetectionContextTurn;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionConversationContext.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionConversationContext): TurnDetectionConversationContext.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionConversationContext, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionConversationContext;
  static deserializeBinaryFromReader(message: TurnDetectionConversationContext, reader: jspb.BinaryReader): TurnDetectionConversationContext;
}

export namespace TurnDetectionConversationContext {
  export type AsObject = {
    turnDetectionContextTurnsList: Array<TurnDetectionContextTurn.AsObject>;
  };
}

export class TurnDetectionContextTurn extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionContextTurn.AsObject);
  getRole(): TurnDetectionContextTurn.Role;
  setRole(value: TurnDetectionContextTurn.Role): TurnDetectionContextTurn;

  getText(): string;
  setText(value: string): TurnDetectionContextTurn;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionContextTurn.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionContextTurn): TurnDetectionContextTurn.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionContextTurn, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionContextTurn;
  static deserializeBinaryFromReader(message: TurnDetectionContextTurn, reader: jspb.BinaryReader): TurnDetectionContextTurn;
}

export namespace TurnDetectionContextTurn {
  export type AsObject = {
    role: TurnDetectionContextTurn.Role;
    text: string;
  };

  export enum Role {
    ROLE_UNSPECIFIED = 0,
    ROLE_USER = 1,
    ROLE_ASSISTANT = 2,
  }
}

export class TurnDetectionHoldBands extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionHoldBands.AsObject);
  getTurnDetectionHoldBandsList(): Array<TurnDetectionHoldBand>;
  setTurnDetectionHoldBandsList(value: Array<TurnDetectionHoldBand>): TurnDetectionHoldBands;
  clearTurnDetectionHoldBandsList(): TurnDetectionHoldBands;
  addTurnDetectionHoldBands(value?: TurnDetectionHoldBand, index?: number): TurnDetectionHoldBand;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionHoldBands.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionHoldBands): TurnDetectionHoldBands.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionHoldBands, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionHoldBands;
  static deserializeBinaryFromReader(message: TurnDetectionHoldBands, reader: jspb.BinaryReader): TurnDetectionHoldBands;
}

export namespace TurnDetectionHoldBands {
  export type AsObject = {
    turnDetectionHoldBandsList: Array<TurnDetectionHoldBand.AsObject>;
  };
}

export class TurnDetectionHoldBand extends jspb.Message {
  constructor();
  constructor(opt_data?: TurnDetectionHoldBand.AsObject);
  getUpperProbability(): number;
  setUpperProbability(value: number): TurnDetectionHoldBand;

  getMaxSilenceSeconds(): number;
  setMaxSilenceSeconds(value: number): TurnDetectionHoldBand;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TurnDetectionHoldBand.AsObject;
  static toObject(includeInstance: boolean, msg: TurnDetectionHoldBand): TurnDetectionHoldBand.AsObject;
  static serializeBinaryToWriter(message: TurnDetectionHoldBand, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TurnDetectionHoldBand;
  static deserializeBinaryFromReader(message: TurnDetectionHoldBand, reader: jspb.BinaryReader): TurnDetectionHoldBand;
}

export namespace TurnDetectionHoldBand {
  export type AsObject = {
    upperProbability: number;
    maxSilenceSeconds: number;
  };
}

export class OpenaiLlmOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: OpenaiLlmOptions.AsObject);
  getApiKey(): string;
  setApiKey(value: string): OpenaiLlmOptions;
  hasApiKey(): boolean;
  clearApiKey(): OpenaiLlmOptions;

  getOrganization(): string;
  setOrganization(value: string): OpenaiLlmOptions;
  hasOrganization(): boolean;
  clearOrganization(): OpenaiLlmOptions;

  getProject(): string;
  setProject(value: string): OpenaiLlmOptions;
  hasProject(): boolean;
  clearProject(): OpenaiLlmOptions;

  getWebhookSecret(): string;
  setWebhookSecret(value: string): OpenaiLlmOptions;
  hasWebhookSecret(): boolean;
  clearWebhookSecret(): OpenaiLlmOptions;

  getBaseUrl(): string;
  setBaseUrl(value: string): OpenaiLlmOptions;
  hasBaseUrl(): boolean;
  clearBaseUrl(): OpenaiLlmOptions;

  getWebsocketBaseUrl(): string;
  setWebsocketBaseUrl(value: string): OpenaiLlmOptions;
  hasWebsocketBaseUrl(): boolean;
  clearWebsocketBaseUrl(): OpenaiLlmOptions;

  getTimeout(): number;
  setTimeout(value: number): OpenaiLlmOptions;
  hasTimeout(): boolean;
  clearTimeout(): OpenaiLlmOptions;

  getMaxRetries(): number;
  setMaxRetries(value: number): OpenaiLlmOptions;
  hasMaxRetries(): boolean;
  clearMaxRetries(): OpenaiLlmOptions;

  getDefaultHeadersMap(): jspb.Map<string, string>;
  clearDefaultHeadersMap(): OpenaiLlmOptions;

  getDefaultQuery(): google_protobuf_struct_pb.Struct | undefined;
  setDefaultQuery(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;
  hasDefaultQuery(): boolean;
  clearDefaultQuery(): OpenaiLlmOptions;

  getStrictResponseValidation(): boolean;
  setStrictResponseValidation(value: boolean): OpenaiLlmOptions;
  hasStrictResponseValidation(): boolean;
  clearStrictResponseValidation(): OpenaiLlmOptions;

  getModel(): string;
  setModel(value: string): OpenaiLlmOptions;

  getFrequencyPenalty(): number;
  setFrequencyPenalty(value: number): OpenaiLlmOptions;
  hasFrequencyPenalty(): boolean;
  clearFrequencyPenalty(): OpenaiLlmOptions;

  getLogitBiasMap(): jspb.Map<string, number>;
  clearLogitBiasMap(): OpenaiLlmOptions;

  getLogprobs(): boolean;
  setLogprobs(value: boolean): OpenaiLlmOptions;
  hasLogprobs(): boolean;
  clearLogprobs(): OpenaiLlmOptions;

  getMaxCompletionTokens(): number;
  setMaxCompletionTokens(value: number): OpenaiLlmOptions;
  hasMaxCompletionTokens(): boolean;
  clearMaxCompletionTokens(): OpenaiLlmOptions;

  getMaxTokens(): number;
  setMaxTokens(value: number): OpenaiLlmOptions;
  hasMaxTokens(): boolean;
  clearMaxTokens(): OpenaiLlmOptions;

  getMetadata(): google_protobuf_struct_pb.Struct | undefined;
  setMetadata(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;
  hasMetadata(): boolean;
  clearMetadata(): OpenaiLlmOptions;

  getN(): number;
  setN(value: number): OpenaiLlmOptions;
  hasN(): boolean;
  clearN(): OpenaiLlmOptions;

  getPresencePenalty(): number;
  setPresencePenalty(value: number): OpenaiLlmOptions;
  hasPresencePenalty(): boolean;
  clearPresencePenalty(): OpenaiLlmOptions;

  getPromptCacheKey(): string;
  setPromptCacheKey(value: string): OpenaiLlmOptions;
  hasPromptCacheKey(): boolean;
  clearPromptCacheKey(): OpenaiLlmOptions;

  getReasoningEffort(): ReasoningEffort;
  setReasoningEffort(value: ReasoningEffort): OpenaiLlmOptions;
  hasReasoningEffort(): boolean;
  clearReasoningEffort(): OpenaiLlmOptions;

  getSeed(): number;
  setSeed(value: number): OpenaiLlmOptions;
  hasSeed(): boolean;
  clearSeed(): OpenaiLlmOptions;

  getServiceTier(): ServiceTier;
  setServiceTier(value: ServiceTier): OpenaiLlmOptions;
  hasServiceTier(): boolean;
  clearServiceTier(): OpenaiLlmOptions;

  getStopList(): Array<string>;
  setStopList(value: Array<string>): OpenaiLlmOptions;
  clearStopList(): OpenaiLlmOptions;
  addStop(value: string, index?: number): OpenaiLlmOptions;

  getStore(): boolean;
  setStore(value: boolean): OpenaiLlmOptions;
  hasStore(): boolean;
  clearStore(): OpenaiLlmOptions;

  getTemperature(): number;
  setTemperature(value: number): OpenaiLlmOptions;
  hasTemperature(): boolean;
  clearTemperature(): OpenaiLlmOptions;

  getTopLogprobs(): number;
  setTopLogprobs(value: number): OpenaiLlmOptions;
  hasTopLogprobs(): boolean;
  clearTopLogprobs(): OpenaiLlmOptions;

  getTopP(): number;
  setTopP(value: number): OpenaiLlmOptions;
  hasTopP(): boolean;
  clearTopP(): OpenaiLlmOptions;

  getUser(): string;
  setUser(value: string): OpenaiLlmOptions;
  hasUser(): boolean;
  clearUser(): OpenaiLlmOptions;

  getVerbosity(): Verbosity;
  setVerbosity(value: Verbosity): OpenaiLlmOptions;
  hasVerbosity(): boolean;
  clearVerbosity(): OpenaiLlmOptions;

  getExtraHeaders(): google_protobuf_struct_pb.Struct | undefined;
  setExtraHeaders(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;
  hasExtraHeaders(): boolean;
  clearExtraHeaders(): OpenaiLlmOptions;

  getExtraQuery(): google_protobuf_struct_pb.Struct | undefined;
  setExtraQuery(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;
  hasExtraQuery(): boolean;
  clearExtraQuery(): OpenaiLlmOptions;

  getExtraBody(): google_protobuf_struct_pb.Struct | undefined;
  setExtraBody(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;
  hasExtraBody(): boolean;
  clearExtraBody(): OpenaiLlmOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): OpenaiLlmOptions.AsObject;
  static toObject(includeInstance: boolean, msg: OpenaiLlmOptions): OpenaiLlmOptions.AsObject;
  static serializeBinaryToWriter(message: OpenaiLlmOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): OpenaiLlmOptions;
  static deserializeBinaryFromReader(message: OpenaiLlmOptions, reader: jspb.BinaryReader): OpenaiLlmOptions;
}

export namespace OpenaiLlmOptions {
  export type AsObject = {
    apiKey?: string;
    organization?: string;
    project?: string;
    webhookSecret?: string;
    baseUrl?: string;
    websocketBaseUrl?: string;
    timeout?: number;
    maxRetries?: number;
    defaultHeadersMap: Array<[string, string]>;
    defaultQuery?: google_protobuf_struct_pb.Struct.AsObject;
    strictResponseValidation?: boolean;
    model: string;
    frequencyPenalty?: number;
    logitBiasMap: Array<[string, number]>;
    logprobs?: boolean;
    maxCompletionTokens?: number;
    maxTokens?: number;
    metadata?: google_protobuf_struct_pb.Struct.AsObject;
    n?: number;
    presencePenalty?: number;
    promptCacheKey?: string;
    reasoningEffort?: ReasoningEffort;
    seed?: number;
    serviceTier?: ServiceTier;
    stopList: Array<string>;
    store?: boolean;
    temperature?: number;
    topLogprobs?: number;
    topP?: number;
    user?: string;
    verbosity?: Verbosity;
    extraHeaders?: google_protobuf_struct_pb.Struct.AsObject;
    extraQuery?: google_protobuf_struct_pb.Struct.AsObject;
    extraBody?: google_protobuf_struct_pb.Struct.AsObject;
  };

  export enum ApiKeyCase {
    _API_KEY_NOT_SET = 0,
    API_KEY = 1,
  }

  export enum OrganizationCase {
    _ORGANIZATION_NOT_SET = 0,
    ORGANIZATION = 2,
  }

  export enum ProjectCase {
    _PROJECT_NOT_SET = 0,
    PROJECT = 3,
  }

  export enum WebhookSecretCase {
    _WEBHOOK_SECRET_NOT_SET = 0,
    WEBHOOK_SECRET = 4,
  }

  export enum BaseUrlCase {
    _BASE_URL_NOT_SET = 0,
    BASE_URL = 5,
  }

  export enum WebsocketBaseUrlCase {
    _WEBSOCKET_BASE_URL_NOT_SET = 0,
    WEBSOCKET_BASE_URL = 6,
  }

  export enum TimeoutCase {
    _TIMEOUT_NOT_SET = 0,
    TIMEOUT = 7,
  }

  export enum MaxRetriesCase {
    _MAX_RETRIES_NOT_SET = 0,
    MAX_RETRIES = 8,
  }

  export enum DefaultQueryCase {
    _DEFAULT_QUERY_NOT_SET = 0,
    DEFAULT_QUERY = 10,
  }

  export enum StrictResponseValidationCase {
    _STRICT_RESPONSE_VALIDATION_NOT_SET = 0,
    STRICT_RESPONSE_VALIDATION = 11,
  }

  export enum FrequencyPenaltyCase {
    _FREQUENCY_PENALTY_NOT_SET = 0,
    FREQUENCY_PENALTY = 13,
  }

  export enum LogprobsCase {
    _LOGPROBS_NOT_SET = 0,
    LOGPROBS = 15,
  }

  export enum MaxCompletionTokensCase {
    _MAX_COMPLETION_TOKENS_NOT_SET = 0,
    MAX_COMPLETION_TOKENS = 16,
  }

  export enum MaxTokensCase {
    _MAX_TOKENS_NOT_SET = 0,
    MAX_TOKENS = 17,
  }

  export enum MetadataCase {
    _METADATA_NOT_SET = 0,
    METADATA = 18,
  }

  export enum NCase {
    _N_NOT_SET = 0,
    N = 19,
  }

  export enum PresencePenaltyCase {
    _PRESENCE_PENALTY_NOT_SET = 0,
    PRESENCE_PENALTY = 20,
  }

  export enum PromptCacheKeyCase {
    _PROMPT_CACHE_KEY_NOT_SET = 0,
    PROMPT_CACHE_KEY = 21,
  }

  export enum ReasoningEffortCase {
    _REASONING_EFFORT_NOT_SET = 0,
    REASONING_EFFORT = 22,
  }

  export enum SeedCase {
    _SEED_NOT_SET = 0,
    SEED = 23,
  }

  export enum ServiceTierCase {
    _SERVICE_TIER_NOT_SET = 0,
    SERVICE_TIER = 24,
  }

  export enum StoreCase {
    _STORE_NOT_SET = 0,
    STORE = 26,
  }

  export enum TemperatureCase {
    _TEMPERATURE_NOT_SET = 0,
    TEMPERATURE = 27,
  }

  export enum TopLogprobsCase {
    _TOP_LOGPROBS_NOT_SET = 0,
    TOP_LOGPROBS = 28,
  }

  export enum TopPCase {
    _TOP_P_NOT_SET = 0,
    TOP_P = 29,
  }

  export enum UserCase {
    _USER_NOT_SET = 0,
    USER = 30,
  }

  export enum VerbosityCase {
    _VERBOSITY_NOT_SET = 0,
    VERBOSITY = 31,
  }

  export enum ExtraHeadersCase {
    _EXTRA_HEADERS_NOT_SET = 0,
    EXTRA_HEADERS = 32,
  }

  export enum ExtraQueryCase {
    _EXTRA_QUERY_NOT_SET = 0,
    EXTRA_QUERY = 33,
  }

  export enum ExtraBodyCase {
    _EXTRA_BODY_NOT_SET = 0,
    EXTRA_BODY = 34,
  }
}

export class VoiceActivityDetection extends jspb.Message {
  constructor();
  constructor(opt_data?: VoiceActivityDetection.AsObject);
  getActive(): string;
  setActive(value: string): VoiceActivityDetection;

  getSamplingRate(): number;
  setSamplingRate(value: number): VoiceActivityDetection;

  getPyannote(): Pyannote | undefined;
  setPyannote(value?: Pyannote): VoiceActivityDetection;
  hasPyannote(): boolean;
  clearPyannote(): VoiceActivityDetection;

  getSilero(): Silero | undefined;
  setSilero(value?: Silero): VoiceActivityDetection;
  hasSilero(): boolean;
  clearSilero(): VoiceActivityDetection;

  getWespeakerTsd(): WespeakerTsd | undefined;
  setWespeakerTsd(value?: WespeakerTsd): VoiceActivityDetection;
  hasWespeakerTsd(): boolean;
  clearWespeakerTsd(): VoiceActivityDetection;

  getVadMethod(): VadMethod;
  setVadMethod(value: VadMethod): VoiceActivityDetection;

  getTsdMethod(): TsdMethod;
  setTsdMethod(value: TsdMethod): VoiceActivityDetection;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): VoiceActivityDetection.AsObject;
  static toObject(includeInstance: boolean, msg: VoiceActivityDetection): VoiceActivityDetection.AsObject;
  static serializeBinaryToWriter(message: VoiceActivityDetection, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): VoiceActivityDetection;
  static deserializeBinaryFromReader(message: VoiceActivityDetection, reader: jspb.BinaryReader): VoiceActivityDetection;
}

export namespace VoiceActivityDetection {
  export type AsObject = {
    active: string;
    samplingRate: number;
    pyannote?: Pyannote.AsObject;
    silero?: Silero.AsObject;
    wespeakerTsd?: WespeakerTsd.AsObject;
    vadMethod: VadMethod;
    tsdMethod: TsdMethod;
  };
}

export class Pyannote extends jspb.Message {
  constructor();
  constructor(opt_data?: Pyannote.AsObject);
  getModelName(): string;
  setModelName(value: string): Pyannote;

  getMinAudioSize(): number;
  setMinAudioSize(value: number): Pyannote;

  getMinDurationOff(): number;
  setMinDurationOff(value: number): Pyannote;

  getMinDurationOn(): number;
  setMinDurationOn(value: number): Pyannote;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): Pyannote;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): Pyannote;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Pyannote.AsObject;
  static toObject(includeInstance: boolean, msg: Pyannote): Pyannote.AsObject;
  static serializeBinaryToWriter(message: Pyannote, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Pyannote;
  static deserializeBinaryFromReader(message: Pyannote, reader: jspb.BinaryReader): Pyannote;
}

export namespace Pyannote {
  export type AsObject = {
    modelName: string;
    minAudioSize: number;
    minDurationOff: number;
    minDurationOn: number;
    tritonServerHost: string;
    tritonServerPort: number;
  };
}

export class Silero extends jspb.Message {
  constructor();
  constructor(opt_data?: Silero.AsObject);
  getModelName(): string;
  setModelName(value: string): Silero;

  getMinAudioSize(): number;
  setMinAudioSize(value: number): Silero;

  getThreshold(): number;
  setThreshold(value: number): Silero;
  hasThreshold(): boolean;
  clearThreshold(): Silero;

  getMinSpeechDurationMs(): number;
  setMinSpeechDurationMs(value: number): Silero;
  hasMinSpeechDurationMs(): boolean;
  clearMinSpeechDurationMs(): Silero;

  getMinSilenceDurationMs(): number;
  setMinSilenceDurationMs(value: number): Silero;
  hasMinSilenceDurationMs(): boolean;
  clearMinSilenceDurationMs(): Silero;

  getSpeechPadMs(): number;
  setSpeechPadMs(value: number): Silero;
  hasSpeechPadMs(): boolean;
  clearSpeechPadMs(): Silero;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): Silero;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): Silero;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Silero.AsObject;
  static toObject(includeInstance: boolean, msg: Silero): Silero.AsObject;
  static serializeBinaryToWriter(message: Silero, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Silero;
  static deserializeBinaryFromReader(message: Silero, reader: jspb.BinaryReader): Silero;
}

export namespace Silero {
  export type AsObject = {
    modelName: string;
    minAudioSize: number;
    threshold?: number;
    minSpeechDurationMs?: number;
    minSilenceDurationMs?: number;
    speechPadMs?: number;
    tritonServerHost: string;
    tritonServerPort: number;
  };

  export enum ThresholdCase {
    _THRESHOLD_NOT_SET = 0,
    THRESHOLD = 3,
  }

  export enum MinSpeechDurationMsCase {
    _MIN_SPEECH_DURATION_MS_NOT_SET = 0,
    MIN_SPEECH_DURATION_MS = 4,
  }

  export enum MinSilenceDurationMsCase {
    _MIN_SILENCE_DURATION_MS_NOT_SET = 0,
    MIN_SILENCE_DURATION_MS = 5,
  }

  export enum SpeechPadMsCase {
    _SPEECH_PAD_MS_NOT_SET = 0,
    SPEECH_PAD_MS = 6,
  }
}

export class WespeakerTsd extends jspb.Message {
  constructor();
  constructor(opt_data?: WespeakerTsd.AsObject);
  getActive(): boolean;
  setActive(value: boolean): WespeakerTsd;

  getModelName(): string;
  setModelName(value: string): WespeakerTsd;

  getTritonServerHost(): string;
  setTritonServerHost(value: string): WespeakerTsd;

  getTritonServerPort(): number;
  setTritonServerPort(value: number): WespeakerTsd;

  getSimilarityThreshold(): number;
  setSimilarityThreshold(value: number): WespeakerTsd;
  hasSimilarityThreshold(): boolean;
  clearSimilarityThreshold(): WespeakerTsd;

  getMinAudioLength(): number;
  setMinAudioLength(value: number): WespeakerTsd;
  hasMinAudioLength(): boolean;
  clearMinAudioLength(): WespeakerTsd;

  getReferenceMaxLength(): number;
  setReferenceMaxLength(value: number): WespeakerTsd;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): WespeakerTsd.AsObject;
  static toObject(includeInstance: boolean, msg: WespeakerTsd): WespeakerTsd.AsObject;
  static serializeBinaryToWriter(message: WespeakerTsd, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): WespeakerTsd;
  static deserializeBinaryFromReader(message: WespeakerTsd, reader: jspb.BinaryReader): WespeakerTsd;
}

export namespace WespeakerTsd {
  export type AsObject = {
    active: boolean;
    modelName: string;
    tritonServerHost: string;
    tritonServerPort: number;
    similarityThreshold?: number;
    minAudioLength?: number;
    referenceMaxLength: number;
  };

  export enum SimilarityThresholdCase {
    _SIMILARITY_THRESHOLD_NOT_SET = 0,
    SIMILARITY_THRESHOLD = 5,
  }

  export enum MinAudioLengthCase {
    _MIN_AUDIO_LENGTH_NOT_SET = 0,
    MIN_AUDIO_LENGTH = 6,
  }
}

export class PostProcessing extends jspb.Message {
  constructor();
  constructor(opt_data?: PostProcessing.AsObject);
  getPipelineList(): Array<string>;
  setPipelineList(value: Array<string>): PostProcessing;
  clearPipelineList(): PostProcessing;
  addPipeline(value: string, index?: number): PostProcessing;

  getPostProcessors(): PostProcessors | undefined;
  setPostProcessors(value?: PostProcessors): PostProcessing;
  hasPostProcessors(): boolean;
  clearPostProcessors(): PostProcessing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PostProcessing.AsObject;
  static toObject(includeInstance: boolean, msg: PostProcessing): PostProcessing.AsObject;
  static serializeBinaryToWriter(message: PostProcessing, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PostProcessing;
  static deserializeBinaryFromReader(message: PostProcessing, reader: jspb.BinaryReader): PostProcessing;
}

export namespace PostProcessing {
  export type AsObject = {
    pipelineList: Array<string>;
    postProcessors?: PostProcessors.AsObject;
  };
}

export class PostProcessors extends jspb.Message {
  constructor();
  constructor(opt_data?: PostProcessors.AsObject);
  getSymSpell(): SymSpell | undefined;
  setSymSpell(value?: SymSpell): PostProcessors;
  hasSymSpell(): boolean;
  clearSymSpell(): PostProcessors;

  getNormalization(): S2tNormalization | undefined;
  setNormalization(value?: S2tNormalization): PostProcessors;
  hasNormalization(): boolean;
  clearNormalization(): PostProcessors;

  getLlmPostProcessing(): S2tLlmPostProcessing | undefined;
  setLlmPostProcessing(value?: S2tLlmPostProcessing): PostProcessors;
  hasLlmPostProcessing(): boolean;
  clearLlmPostProcessing(): PostProcessors;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PostProcessors.AsObject;
  static toObject(includeInstance: boolean, msg: PostProcessors): PostProcessors.AsObject;
  static serializeBinaryToWriter(message: PostProcessors, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PostProcessors;
  static deserializeBinaryFromReader(message: PostProcessors, reader: jspb.BinaryReader): PostProcessors;
}

export namespace PostProcessors {
  export type AsObject = {
    symSpell?: SymSpell.AsObject;
    normalization?: S2tNormalization.AsObject;
    llmPostProcessing?: S2tLlmPostProcessing.AsObject;
  };
}

export class SymSpell extends jspb.Message {
  constructor();
  constructor(opt_data?: SymSpell.AsObject);
  getDictPath(): string;
  setDictPath(value: string): SymSpell;

  getMaxDictionaryEditDistance(): number;
  setMaxDictionaryEditDistance(value: number): SymSpell;

  getPrefixLength(): number;
  setPrefixLength(value: number): SymSpell;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SymSpell.AsObject;
  static toObject(includeInstance: boolean, msg: SymSpell): SymSpell.AsObject;
  static serializeBinaryToWriter(message: SymSpell, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SymSpell;
  static deserializeBinaryFromReader(message: SymSpell, reader: jspb.BinaryReader): SymSpell;
}

export namespace SymSpell {
  export type AsObject = {
    dictPath: string;
    maxDictionaryEditDistance: number;
    prefixLength: number;
  };
}

export class S2tNormalization extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tNormalization.AsObject);
  getLanguage(): string;
  setLanguage(value: string): S2tNormalization;

  getPipelineList(): Array<string>;
  setPipelineList(value: Array<string>): S2tNormalization;
  clearPipelineList(): S2tNormalization;
  addPipeline(value: string, index?: number): S2tNormalization;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tNormalization.AsObject;
  static toObject(includeInstance: boolean, msg: S2tNormalization): S2tNormalization.AsObject;
  static serializeBinaryToWriter(message: S2tNormalization, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tNormalization;
  static deserializeBinaryFromReader(message: S2tNormalization, reader: jspb.BinaryReader): S2tNormalization;
}

export namespace S2tNormalization {
  export type AsObject = {
    language: string;
    pipelineList: Array<string>;
  };
}

export class S2tLlmPostProcessing extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessing.AsObject);
  getS2tLlmPostProcessingOpenaiOptions(): OpenaiLlmOptions | undefined;
  setS2tLlmPostProcessingOpenaiOptions(value?: OpenaiLlmOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingOpenaiOptions(): boolean;
  clearS2tLlmPostProcessingOpenaiOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingSystemPrompt(): string;
  setS2tLlmPostProcessingSystemPrompt(value: string): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingSystemPrompt(): boolean;
  clearS2tLlmPostProcessingSystemPrompt(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingEndingPrompt(): string;
  setS2tLlmPostProcessingEndingPrompt(value: string): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingEndingPrompt(): boolean;
  clearS2tLlmPostProcessingEndingPrompt(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingCasingOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setS2tLlmPostProcessingCasingOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingCasingOptions(): boolean;
  clearS2tLlmPostProcessingCasingOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingPunctuationOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setS2tLlmPostProcessingPunctuationOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingPunctuationOptions(): boolean;
  clearS2tLlmPostProcessingPunctuationOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingSpellingCorrectionOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setS2tLlmPostProcessingSpellingCorrectionOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingSpellingCorrectionOptions(): boolean;
  clearS2tLlmPostProcessingSpellingCorrectionOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingSemanticCorrectionOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setS2tLlmPostProcessingSemanticCorrectionOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingSemanticCorrectionOptions(): boolean;
  clearS2tLlmPostProcessingSemanticCorrectionOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingTranslationOptions(): S2tLlmPostProcessingTranslationOptions | undefined;
  setS2tLlmPostProcessingTranslationOptions(value?: S2tLlmPostProcessingTranslationOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingTranslationOptions(): boolean;
  clearS2tLlmPostProcessingTranslationOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingInverseNormalizationOptions(): S2tLlmPostProcessingInverseNormalizationOptions | undefined;
  setS2tLlmPostProcessingInverseNormalizationOptions(value?: S2tLlmPostProcessingInverseNormalizationOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingInverseNormalizationOptions(): boolean;
  clearS2tLlmPostProcessingInverseNormalizationOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingNormalizationOptions(): S2tLlmPostProcessingNormalizationOptions | undefined;
  setS2tLlmPostProcessingNormalizationOptions(value?: S2tLlmPostProcessingNormalizationOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingNormalizationOptions(): boolean;
  clearS2tLlmPostProcessingNormalizationOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingSummarizationOptions(): S2tLlmPostProcessingSummarizationOptions | undefined;
  setS2tLlmPostProcessingSummarizationOptions(value?: S2tLlmPostProcessingSummarizationOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingSummarizationOptions(): boolean;
  clearS2tLlmPostProcessingSummarizationOptions(): S2tLlmPostProcessing;

  getS2tLlmPostProcessingUserPromptOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setS2tLlmPostProcessingUserPromptOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;
  hasS2tLlmPostProcessingUserPromptOptions(): boolean;
  clearS2tLlmPostProcessingUserPromptOptions(): S2tLlmPostProcessing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessing.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessing): S2tLlmPostProcessing.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessing, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessing;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessing, reader: jspb.BinaryReader): S2tLlmPostProcessing;
}

export namespace S2tLlmPostProcessing {
  export type AsObject = {
    s2tLlmPostProcessingOpenaiOptions?: OpenaiLlmOptions.AsObject;
    s2tLlmPostProcessingSystemPrompt?: string;
    s2tLlmPostProcessingEndingPrompt?: string;
    s2tLlmPostProcessingCasingOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingPunctuationOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingSpellingCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingSemanticCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    s2tLlmPostProcessingTranslationOptions?: S2tLlmPostProcessingTranslationOptions.AsObject;
    s2tLlmPostProcessingInverseNormalizationOptions?: S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
    s2tLlmPostProcessingNormalizationOptions?: S2tLlmPostProcessingNormalizationOptions.AsObject;
    s2tLlmPostProcessingSummarizationOptions?: S2tLlmPostProcessingSummarizationOptions.AsObject;
    s2tLlmPostProcessingUserPromptOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  };

  export enum S2tLlmPostProcessingOpenaiOptionsCase {
    _S2T_LLM_POST_PROCESSING_OPENAI_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_OPENAI_OPTIONS = 1,
  }

  export enum S2tLlmPostProcessingSystemPromptCase {
    _S2T_LLM_POST_PROCESSING_SYSTEM_PROMPT_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_SYSTEM_PROMPT = 2,
  }

  export enum S2tLlmPostProcessingEndingPromptCase {
    _S2T_LLM_POST_PROCESSING_ENDING_PROMPT_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_ENDING_PROMPT = 3,
  }

  export enum S2tLlmPostProcessingCasingOptionsCase {
    _S2T_LLM_POST_PROCESSING_CASING_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_CASING_OPTIONS = 4,
  }

  export enum S2tLlmPostProcessingPunctuationOptionsCase {
    _S2T_LLM_POST_PROCESSING_PUNCTUATION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_PUNCTUATION_OPTIONS = 5,
  }

  export enum S2tLlmPostProcessingSpellingCorrectionOptionsCase {
    _S2T_LLM_POST_PROCESSING_SPELLING_CORRECTION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_SPELLING_CORRECTION_OPTIONS = 6,
  }

  export enum S2tLlmPostProcessingSemanticCorrectionOptionsCase {
    _S2T_LLM_POST_PROCESSING_SEMANTIC_CORRECTION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_SEMANTIC_CORRECTION_OPTIONS = 7,
  }

  export enum S2tLlmPostProcessingTranslationOptionsCase {
    _S2T_LLM_POST_PROCESSING_TRANSLATION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_TRANSLATION_OPTIONS = 8,
  }

  export enum S2tLlmPostProcessingInverseNormalizationOptionsCase {
    _S2T_LLM_POST_PROCESSING_INVERSE_NORMALIZATION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_INVERSE_NORMALIZATION_OPTIONS = 9,
  }

  export enum S2tLlmPostProcessingNormalizationOptionsCase {
    _S2T_LLM_POST_PROCESSING_NORMALIZATION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_NORMALIZATION_OPTIONS = 10,
  }

  export enum S2tLlmPostProcessingSummarizationOptionsCase {
    _S2T_LLM_POST_PROCESSING_SUMMARIZATION_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_SUMMARIZATION_OPTIONS = 11,
  }

  export enum S2tLlmPostProcessingUserPromptOptionsCase {
    _S2T_LLM_POST_PROCESSING_USER_PROMPT_OPTIONS_NOT_SET = 0,
    S2T_LLM_POST_PROCESSING_USER_PROMPT_OPTIONS = 12,
  }
}

export class S2tLlmPostProcessingTranslationOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessingTranslationOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): S2tLlmPostProcessingTranslationOptions;
  hasActive(): boolean;
  clearActive(): S2tLlmPostProcessingTranslationOptions;

  getLanguage(): string;
  setLanguage(value: string): S2tLlmPostProcessingTranslationOptions;
  hasLanguage(): boolean;
  clearLanguage(): S2tLlmPostProcessingTranslationOptions;

  getPrompt(): string;
  setPrompt(value: string): S2tLlmPostProcessingTranslationOptions;
  hasPrompt(): boolean;
  clearPrompt(): S2tLlmPostProcessingTranslationOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessingTranslationOptions.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingTranslationOptions): S2tLlmPostProcessingTranslationOptions.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessingTranslationOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingTranslationOptions;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessingTranslationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingTranslationOptions;
}

export namespace S2tLlmPostProcessingTranslationOptions {
  export type AsObject = {
    active?: boolean;
    language?: string;
    prompt?: string;
  };

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum LanguageCase {
    _LANGUAGE_NOT_SET = 0,
    LANGUAGE = 2,
  }

  export enum PromptCase {
    _PROMPT_NOT_SET = 0,
    PROMPT = 3,
  }
}

export class S2tLlmPostProcessingInverseNormalizationOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessingInverseNormalizationOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): S2tLlmPostProcessingInverseNormalizationOptions;
  hasActive(): boolean;
  clearActive(): S2tLlmPostProcessingInverseNormalizationOptions;

  getEmail(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setEmail(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasEmail(): boolean;
  clearEmail(): S2tLlmPostProcessingInverseNormalizationOptions;

  getPhoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setPhoneNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasPhoneNumber(): boolean;
  clearPhoneNumber(): S2tLlmPostProcessingInverseNormalizationOptions;

  getDateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setDateAndTime(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasDateAndTime(): boolean;
  clearDateAndTime(): S2tLlmPostProcessingInverseNormalizationOptions;

  getCreditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setCreditCardNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasCreditCardNumber(): boolean;
  clearCreditCardNumber(): S2tLlmPostProcessingInverseNormalizationOptions;

  getSocialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setSocialSecurityNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasSocialSecurityNumber(): boolean;
  clearSocialSecurityNumber(): S2tLlmPostProcessingInverseNormalizationOptions;

  getTimeZone(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setTimeZone(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;
  hasTimeZone(): boolean;
  clearTimeZone(): S2tLlmPostProcessingInverseNormalizationOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingInverseNormalizationOptions): S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessingInverseNormalizationOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingInverseNormalizationOptions;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessingInverseNormalizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingInverseNormalizationOptions;
}

export namespace S2tLlmPostProcessingInverseNormalizationOptions {
  export type AsObject = {
    active?: boolean;
    email?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  };

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum EmailCase {
    _EMAIL_NOT_SET = 0,
    EMAIL = 2,
  }

  export enum PhoneNumberCase {
    _PHONE_NUMBER_NOT_SET = 0,
    PHONE_NUMBER = 3,
  }

  export enum DateAndTimeCase {
    _DATE_AND_TIME_NOT_SET = 0,
    DATE_AND_TIME = 4,
  }

  export enum CreditCardNumberCase {
    _CREDIT_CARD_NUMBER_NOT_SET = 0,
    CREDIT_CARD_NUMBER = 5,
  }

  export enum SocialSecurityNumberCase {
    _SOCIAL_SECURITY_NUMBER_NOT_SET = 0,
    SOCIAL_SECURITY_NUMBER = 6,
  }

  export enum TimeZoneCase {
    _TIME_ZONE_NOT_SET = 0,
    TIME_ZONE = 7,
  }
}

export class S2tLlmPostProcessingNormalizationOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessingNormalizationOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): S2tLlmPostProcessingNormalizationOptions;
  hasActive(): boolean;
  clearActive(): S2tLlmPostProcessingNormalizationOptions;

  getEmail(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setEmail(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasEmail(): boolean;
  clearEmail(): S2tLlmPostProcessingNormalizationOptions;

  getPhoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setPhoneNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasPhoneNumber(): boolean;
  clearPhoneNumber(): S2tLlmPostProcessingNormalizationOptions;

  getDateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setDateAndTime(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasDateAndTime(): boolean;
  clearDateAndTime(): S2tLlmPostProcessingNormalizationOptions;

  getCreditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setCreditCardNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasCreditCardNumber(): boolean;
  clearCreditCardNumber(): S2tLlmPostProcessingNormalizationOptions;

  getSocialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setSocialSecurityNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasSocialSecurityNumber(): boolean;
  clearSocialSecurityNumber(): S2tLlmPostProcessingNormalizationOptions;

  getTimeZone(): S2tLlmPostProcessingSubTaskOptions | undefined;
  setTimeZone(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;
  hasTimeZone(): boolean;
  clearTimeZone(): S2tLlmPostProcessingNormalizationOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessingNormalizationOptions.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingNormalizationOptions): S2tLlmPostProcessingNormalizationOptions.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessingNormalizationOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingNormalizationOptions;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessingNormalizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingNormalizationOptions;
}

export namespace S2tLlmPostProcessingNormalizationOptions {
  export type AsObject = {
    active?: boolean;
    email?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject;
    timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject;
  };

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum EmailCase {
    _EMAIL_NOT_SET = 0,
    EMAIL = 2,
  }

  export enum PhoneNumberCase {
    _PHONE_NUMBER_NOT_SET = 0,
    PHONE_NUMBER = 3,
  }

  export enum DateAndTimeCase {
    _DATE_AND_TIME_NOT_SET = 0,
    DATE_AND_TIME = 4,
  }

  export enum CreditCardNumberCase {
    _CREDIT_CARD_NUMBER_NOT_SET = 0,
    CREDIT_CARD_NUMBER = 5,
  }

  export enum SocialSecurityNumberCase {
    _SOCIAL_SECURITY_NUMBER_NOT_SET = 0,
    SOCIAL_SECURITY_NUMBER = 6,
  }

  export enum TimeZoneCase {
    _TIME_ZONE_NOT_SET = 0,
    TIME_ZONE = 7,
  }
}

export class S2tLlmPostProcessingSummarizationOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessingSummarizationOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): S2tLlmPostProcessingSummarizationOptions;
  hasActive(): boolean;
  clearActive(): S2tLlmPostProcessingSummarizationOptions;

  getPrompt(): string;
  setPrompt(value: string): S2tLlmPostProcessingSummarizationOptions;
  hasPrompt(): boolean;
  clearPrompt(): S2tLlmPostProcessingSummarizationOptions;

  getMinChars(): number;
  setMinChars(value: number): S2tLlmPostProcessingSummarizationOptions;
  hasMinChars(): boolean;
  clearMinChars(): S2tLlmPostProcessingSummarizationOptions;

  getMaxChars(): number;
  setMaxChars(value: number): S2tLlmPostProcessingSummarizationOptions;
  hasMaxChars(): boolean;
  clearMaxChars(): S2tLlmPostProcessingSummarizationOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessingSummarizationOptions.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingSummarizationOptions): S2tLlmPostProcessingSummarizationOptions.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessingSummarizationOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingSummarizationOptions;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessingSummarizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingSummarizationOptions;
}

export namespace S2tLlmPostProcessingSummarizationOptions {
  export type AsObject = {
    active?: boolean;
    prompt?: string;
    minChars?: number;
    maxChars?: number;
  };

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum PromptCase {
    _PROMPT_NOT_SET = 0,
    PROMPT = 2,
  }

  export enum MinCharsCase {
    _MIN_CHARS_NOT_SET = 0,
    MIN_CHARS = 3,
  }

  export enum MaxCharsCase {
    _MAX_CHARS_NOT_SET = 0,
    MAX_CHARS = 4,
  }
}

export class S2tLlmPostProcessingSubTaskOptions extends jspb.Message {
  constructor();
  constructor(opt_data?: S2tLlmPostProcessingSubTaskOptions.AsObject);
  getActive(): boolean;
  setActive(value: boolean): S2tLlmPostProcessingSubTaskOptions;
  hasActive(): boolean;
  clearActive(): S2tLlmPostProcessingSubTaskOptions;

  getPrompt(): string;
  setPrompt(value: string): S2tLlmPostProcessingSubTaskOptions;
  hasPrompt(): boolean;
  clearPrompt(): S2tLlmPostProcessingSubTaskOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): S2tLlmPostProcessingSubTaskOptions.AsObject;
  static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingSubTaskOptions.AsObject;
  static serializeBinaryToWriter(message: S2tLlmPostProcessingSubTaskOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingSubTaskOptions;
  static deserializeBinaryFromReader(message: S2tLlmPostProcessingSubTaskOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingSubTaskOptions;
}

export namespace S2tLlmPostProcessingSubTaskOptions {
  export type AsObject = {
    active?: boolean;
    prompt?: string;
  };

  export enum ActiveCase {
    _ACTIVE_NOT_SET = 0,
    ACTIVE = 1,
  }

  export enum PromptCase {
    _PROMPT_NOT_SET = 0,
    PROMPT = 2,
  }
}

export class Logging extends jspb.Message {
  constructor();
  constructor(opt_data?: Logging.AsObject);
  getType(): string;
  setType(value: string): Logging;

  getPath(): string;
  setPath(value: string): Logging;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Logging.AsObject;
  static toObject(includeInstance: boolean, msg: Logging): Logging.AsObject;
  static serializeBinaryToWriter(message: Logging, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Logging;
  static deserializeBinaryFromReader(message: Logging, reader: jspb.BinaryReader): Logging;
}

export namespace Logging {
  export type AsObject = {
    type: string;
    path: string;
  };
}

export class ListS2tLanguageModelsRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tLanguageModelsRequest.AsObject);
  getIdsList(): Array<string>;
  setIdsList(value: Array<string>): ListS2tLanguageModelsRequest;
  clearIdsList(): ListS2tLanguageModelsRequest;
  addIds(value: string, index?: number): ListS2tLanguageModelsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tLanguageModelsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tLanguageModelsRequest): ListS2tLanguageModelsRequest.AsObject;
  static serializeBinaryToWriter(message: ListS2tLanguageModelsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tLanguageModelsRequest;
  static deserializeBinaryFromReader(message: ListS2tLanguageModelsRequest, reader: jspb.BinaryReader): ListS2tLanguageModelsRequest;
}

export namespace ListS2tLanguageModelsRequest {
  export type AsObject = {
    idsList: Array<string>;
  };
}

export class LanguageModelPipelineId extends jspb.Message {
  constructor();
  constructor(opt_data?: LanguageModelPipelineId.AsObject);
  getPipelineId(): string;
  setPipelineId(value: string): LanguageModelPipelineId;

  getModelNamesList(): Array<string>;
  setModelNamesList(value: Array<string>): LanguageModelPipelineId;
  clearModelNamesList(): LanguageModelPipelineId;
  addModelNames(value: string, index?: number): LanguageModelPipelineId;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LanguageModelPipelineId.AsObject;
  static toObject(includeInstance: boolean, msg: LanguageModelPipelineId): LanguageModelPipelineId.AsObject;
  static serializeBinaryToWriter(message: LanguageModelPipelineId, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LanguageModelPipelineId;
  static deserializeBinaryFromReader(message: LanguageModelPipelineId, reader: jspb.BinaryReader): LanguageModelPipelineId;
}

export namespace LanguageModelPipelineId {
  export type AsObject = {
    pipelineId: string;
    modelNamesList: Array<string>;
  };
}

export class ListS2tLanguageModelsResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tLanguageModelsResponse.AsObject);
  getLmPipelineIdsList(): Array<LanguageModelPipelineId>;
  setLmPipelineIdsList(value: Array<LanguageModelPipelineId>): ListS2tLanguageModelsResponse;
  clearLmPipelineIdsList(): ListS2tLanguageModelsResponse;
  addLmPipelineIds(value?: LanguageModelPipelineId, index?: number): LanguageModelPipelineId;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tLanguageModelsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tLanguageModelsResponse): ListS2tLanguageModelsResponse.AsObject;
  static serializeBinaryToWriter(message: ListS2tLanguageModelsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tLanguageModelsResponse;
  static deserializeBinaryFromReader(message: ListS2tLanguageModelsResponse, reader: jspb.BinaryReader): ListS2tLanguageModelsResponse;
}

export namespace ListS2tLanguageModelsResponse {
  export type AsObject = {
    lmPipelineIdsList: Array<LanguageModelPipelineId.AsObject>;
  };
}

export class CreateUserLanguageModelRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: CreateUserLanguageModelRequest.AsObject);
  getLanguageModelName(): string;
  setLanguageModelName(value: string): CreateUserLanguageModelRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateUserLanguageModelRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateUserLanguageModelRequest): CreateUserLanguageModelRequest.AsObject;
  static serializeBinaryToWriter(message: CreateUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateUserLanguageModelRequest;
  static deserializeBinaryFromReader(message: CreateUserLanguageModelRequest, reader: jspb.BinaryReader): CreateUserLanguageModelRequest;
}

export namespace CreateUserLanguageModelRequest {
  export type AsObject = {
    languageModelName: string;
  };
}

export class DeleteUserLanguageModelRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: DeleteUserLanguageModelRequest.AsObject);
  getLanguageModelName(): string;
  setLanguageModelName(value: string): DeleteUserLanguageModelRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteUserLanguageModelRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteUserLanguageModelRequest): DeleteUserLanguageModelRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteUserLanguageModelRequest;
  static deserializeBinaryFromReader(message: DeleteUserLanguageModelRequest, reader: jspb.BinaryReader): DeleteUserLanguageModelRequest;
}

export namespace DeleteUserLanguageModelRequest {
  export type AsObject = {
    languageModelName: string;
  };
}

export class AddDataToUserLanguageModelRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: AddDataToUserLanguageModelRequest.AsObject);
  getLanguageModelName(): string;
  setLanguageModelName(value: string): AddDataToUserLanguageModelRequest;

  getZippedData(): Uint8Array | string;
  getZippedData_asU8(): Uint8Array;
  getZippedData_asB64(): string;
  setZippedData(value: Uint8Array | string): AddDataToUserLanguageModelRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddDataToUserLanguageModelRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AddDataToUserLanguageModelRequest): AddDataToUserLanguageModelRequest.AsObject;
  static serializeBinaryToWriter(message: AddDataToUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddDataToUserLanguageModelRequest;
  static deserializeBinaryFromReader(message: AddDataToUserLanguageModelRequest, reader: jspb.BinaryReader): AddDataToUserLanguageModelRequest;
}

export namespace AddDataToUserLanguageModelRequest {
  export type AsObject = {
    languageModelName: string;
    zippedData: Uint8Array | string;
  };
}

export class TrainUserLanguageModelRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: TrainUserLanguageModelRequest.AsObject);
  getLanguageModelName(): string;
  setLanguageModelName(value: string): TrainUserLanguageModelRequest;

  getOrder(): number;
  setOrder(value: number): TrainUserLanguageModelRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TrainUserLanguageModelRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TrainUserLanguageModelRequest): TrainUserLanguageModelRequest.AsObject;
  static serializeBinaryToWriter(message: TrainUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TrainUserLanguageModelRequest;
  static deserializeBinaryFromReader(message: TrainUserLanguageModelRequest, reader: jspb.BinaryReader): TrainUserLanguageModelRequest;
}

export namespace TrainUserLanguageModelRequest {
  export type AsObject = {
    languageModelName: string;
    order: number;
  };
}

export class ListS2tNormalizationPipelinesRequest extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tNormalizationPipelinesRequest.AsObject);
  getLanguage(): string;
  setLanguage(value: string): ListS2tNormalizationPipelinesRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tNormalizationPipelinesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tNormalizationPipelinesRequest): ListS2tNormalizationPipelinesRequest.AsObject;
  static serializeBinaryToWriter(message: ListS2tNormalizationPipelinesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tNormalizationPipelinesRequest;
  static deserializeBinaryFromReader(message: ListS2tNormalizationPipelinesRequest, reader: jspb.BinaryReader): ListS2tNormalizationPipelinesRequest;
}

export namespace ListS2tNormalizationPipelinesRequest {
  export type AsObject = {
    language: string;
  };
}

export class ListS2tNormalizationPipelinesResponse extends jspb.Message {
  constructor();
  constructor(opt_data?: ListS2tNormalizationPipelinesResponse.AsObject);
  getS2tNormalizationPipelinesList(): Array<string>;
  setS2tNormalizationPipelinesList(value: Array<string>): ListS2tNormalizationPipelinesResponse;
  clearS2tNormalizationPipelinesList(): ListS2tNormalizationPipelinesResponse;
  addS2tNormalizationPipelines(value: string, index?: number): ListS2tNormalizationPipelinesResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListS2tNormalizationPipelinesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListS2tNormalizationPipelinesResponse): ListS2tNormalizationPipelinesResponse.AsObject;
  static serializeBinaryToWriter(message: ListS2tNormalizationPipelinesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListS2tNormalizationPipelinesResponse;
  static deserializeBinaryFromReader(message: ListS2tNormalizationPipelinesResponse, reader: jspb.BinaryReader): ListS2tNormalizationPipelinesResponse;
}

export namespace ListS2tNormalizationPipelinesResponse {
  export type AsObject = {
    s2tNormalizationPipelinesList: Array<string>;
  };
}

export enum Decoding {
  DEFAULT = 0,
  GREEDY = 1,
  BEAM_SEARCH_WITH_LM = 2,
  BEAM_SEARCH = 3,
}
export enum InferenceBackend {
  INFERENCE_BACKEND_UNKNOWN = 0,
  INFERENCE_BACKEND_PYTORCH = 1,
  INFERENCE_BACKEND_FLAX = 2,
  INFERENCE_BACKEND_CLOUD_SERVICE_AMAZON = 3,
  INFERENCE_BACKEND_CLOUD_SERVICE_DEEPGRAM = 4,
  INFERENCE_BACKEND_CLOUD_SERVICE_GOOGLE = 5,
  INFERENCE_BACKEND_CLOUD_SERVICE_MICROSOFT = 6,
}
export enum ServiceTier {
  SERVICE_TIER_UNSPECIFIED = 0,
  SERVICE_TIER_AUTO = 1,
  SERVICE_TIER_DEFAULT = 2,
  SERVICE_TIER_FLEX = 3,
  SERVICE_TIER_SCALE = 4,
  SERVICE_TIER_PRIORITY = 5,
}
export enum Verbosity {
  VERBOSITY_UNSPECIFIED = 0,
  VERBOSITY_LOW = 1,
  VERBOSITY_MEDIUM = 2,
  VERBOSITY_HIGH = 3,
}
export enum ReasoningEffort {
  REASONING_EFFORT_UNSPECIFIED = 0,
  REASONING_EFFORT_MINIMAL = 1,
  REASONING_EFFORT_LOW = 2,
  REASONING_EFFORT_MEDIUM = 3,
  REASONING_EFFORT_HIGH = 4,
}
export enum VadMethod {
  VAD_METHOD_UNSPECIFIED = 0,
  VAD_METHOD_PYANNOTE = 1,
  VAD_METHOD_SILERO = 2,
}
export enum TsdMethod {
  TSD_METHOD_UNSPECIFIED = 0,
  TSD_METHOD_NONE = 1,
  TSD_METHOD_PYANNOTE = 2,
  TSD_METHOD_WESPEAKER = 3,
}
