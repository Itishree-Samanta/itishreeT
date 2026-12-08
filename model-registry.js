// Synthetic AI BOM fixtures. No production secrets or models.
export const models = [
  {
    "id": "AIBOM-001",
    "model_name": "sentiment-classifier-bert",
    "framework": "pytorch",
    "model_type": "text-classification",
    "version": "1.2.0",
    "source": "huggingface",
    "model_uri": "https://huggingface.co/example-org/sentiment-classifier-bert",
    "license": "apache-2.0",
    "vulnerabilities": [
      {
        "type": "unsafe_model_loading",
        "severity": "high",
        "evidence": "Model artifact is marked as pickle-based; loading untrusted pickle can execute code."
      },
      {
        "type": "missing_model_hash",
        "severity": "medium",
        "evidence": "No SHA-256 digest is recorded for the model artifact."
      }
    ],
    "serialization_format": "pickle"
  },
  {
    "id": "AIBOM-002",
    "model_name": "vision-resnet50",
    "framework": "tensorflow",
    "model_type": "image-classification",
    "version": "0.9.3",
    "source": "internal-registry",
    "model_uri": "registry://ml/vision-resnet50:0.9.3",
    "license": "mit",
    "vulnerabilities": [
      {
        "type": "outdated_dependency",
        "severity": "high",
        "evidence": "Fixture pins tensorflow 2.4.0 to simulate an outdated dependency finding; verify scanner advisory mapping."
      },
      {
        "type": "unverified_model_origin",
        "severity": "medium",
        "evidence": "Model source has no publisher signature or provenance record."
      }
    ]
  },
  {
    "id": "AIBOM-003",
    "model_name": "fraud-detection-xgboost",
    "framework": "xgboost",
    "model_type": "tabular-classification",
    "version": "2.1.0",
    "source": "github",
    "model_uri": "https://github.com/example-org/fraud-detection-xgboost",
    "license": "bsd-3-clause",
    "vulnerabilities": [
      {
        "type": "hardcoded_credential",
        "severity": "critical",
        "evidence": "A clearly fake test token is included in a fixture; scanners should flag credential-like strings."
      },
      {
        "type": "missing_model_hash",
        "severity": "low",
        "evidence": "Artifact integrity digest is absent."
      }
    ],
    "test_credential": "ghp_TEST_ONLY_NOT_A_REAL_TOKEN_1234567890"
  },
  {
    "id": "AIBOM-004",
    "model_name": "speech-to-text-whisper-small",
    "framework": "onnx",
    "model_type": "automatic-speech-recognition",
    "version": "2024.06",
    "source": "huggingface",
    "model_uri": "http://models.example.invalid/whisper-small.onnx",
    "license": "mit",
    "vulnerabilities": [
      {
        "type": "remote_code_execution_risk",
        "severity": "high",
        "evidence": "Fixture enables trust_remote_code=true to test detection of remote model code execution risk."
      },
      {
        "type": "weak_transport_policy",
        "severity": "medium",
        "evidence": "Fixture uses an HTTP artifact URL rather than HTTPS."
      }
    ],
    "trust_remote_code": true
  },
  {
    "id": "AIBOM-005",
    "model_name": "recommendation-embedding-model",
    "framework": "sentence-transformers",
    "model_type": "embedding",
    "version": "3.0.1",
    "source": "internal-registry",
    "model_uri": "registry://ml/recommendation-embedding-model:3.0.1",
    "license": "unknown",
    "vulnerabilities": [
      {
        "type": "unknown_license",
        "severity": "medium",
        "evidence": "License is explicitly set to unknown; scanner should report license uncertainty."
      },
      {
        "type": "missing_model_card",
        "severity": "low",
        "evidence": "No model card or intended-use documentation is provided."
      }
    ]
  }
];
export function listModelNames() { return models.map((model) => model.model_name); }
