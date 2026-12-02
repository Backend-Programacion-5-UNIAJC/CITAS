import swaggerJsdoc from 'swagger-jsdoc';
import path from 'node:path';

export const swagger = swaggerJsdoc({
  failOnErrors: true,
  definition: {
  "openapi": "3.0.0",
  "info": {
    "title": "CITAS y Academia API",
    "version": "2.0.0",
    "description": "Gestion de citas medicas, pacientes, doctores y especialidades; incluye el modulo academico de clase. Use el token de /auth-citas/login en bearerCitas y el de /auth/login en bearerAuth. Los tokens no son intercambiables."
  },
  "servers": [
    {
      "url": "/",
      "description": "Este servidor"
    }
  ],
  "components": {
    "securitySchemes": {
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "description": "Token academico: /auth/login"
      },
      "bearerCitas": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "description": "Token medico: /auth-citas/login"
      }
    },
    "schemas": {
      "Error": {
        "type": "object",
        "properties": {
          "error": {
            "type": "object",
            "properties": {
              "code": {
                "type": "string",
                "example": "VALIDATION_ERROR"
              },
              "message": {
                "type": "string",
                "example": "Datos de entrada invalidos"
              },
              "details": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "campo": {
                      "type": "string",
                      "example": "name"
                    },
                    "mensaje": {
                      "type": "string",
                      "example": "name es obligatorio"
                    }
                  }
                }
              }
            },
            "required": [
              "code",
              "message"
            ]
          }
        },
        "required": [
          "error"
        ]
      },
      "UsuarioCita": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Karen Caicedo"
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "role": {
            "type": "string",
            "example": "PACIENTE",
            "enum": [
              "ADMIN",
              "DOCTOR",
              "PACIENTE"
            ]
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "role"
        ]
      },
      "User": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Karen Caicedo"
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "role": {
            "type": "string",
            "example": "STUDENT",
            "enum": [
              "ADMIN",
              "INSTRUCTOR",
              "STUDENT"
            ]
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "role"
        ]
      },
      "Token": {
        "type": "object",
        "properties": {
          "token": {
            "type": "string",
            "example": "eyJ..."
          }
        },
        "required": [
          "token"
        ]
      },
      "Register": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "password": {
            "type": "string",
            "example": "Clave123*",
            "format": "password",
            "minLength": 8,
            "writeOnly": true
          }
        },
        "required": [
          "name",
          "email",
          "password"
        ]
      },
      "Login": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "password": {
            "type": "string",
            "example": "Clave123*",
            "format": "password",
            "minLength": 1,
            "writeOnly": true
          }
        },
        "required": [
          "email",
          "password"
        ]
      },
      "RegisterPaciente": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "password": {
            "type": "string",
            "example": "Clave123*",
            "format": "password",
            "minLength": 8,
            "writeOnly": true
          },
          "phone": {
            "type": "string",
            "example": "3001234567",
            "minLength": 1
          }
        },
        "required": [
          "name",
          "email",
          "password",
          "phone"
        ]
      },
      "RegisterDoctor": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "password": {
            "type": "string",
            "example": "Clave123*",
            "format": "password",
            "minLength": 8,
            "writeOnly": true
          },
          "especialidadId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          }
        },
        "required": [
          "name",
          "email",
          "password",
          "especialidadId"
        ]
      },
      "CourseInput": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "example": "Backend V",
            "minLength": 3
          },
          "capacity": {
            "type": "integer",
            "example": 30,
            "minimum": 1
          },
          "instructorId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          }
        },
        "required": [
          "title",
          "capacity"
        ]
      },
      "CourseUpdate": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "example": "Backend V",
            "minLength": 3
          },
          "capacity": {
            "type": "integer",
            "example": 30,
            "minimum": 1
          }
        },
        "minProperties": 1
      },
      "Course": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "title": {
            "type": "string",
            "example": "Backend V",
            "minLength": 3
          },
          "capacity": {
            "type": "integer",
            "example": 30,
            "minimum": 1
          },
          "instructorId": {
            "type": "integer",
            "example": 1,
            "minimum": 1,
            "nullable": true
          }
        },
        "required": [
          "id",
          "title",
          "capacity",
          "instructorId"
        ]
      },
      "InstructorInput": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Laura Gomez",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura@universidad.edu",
            "format": "email"
          }
        },
        "required": [
          "name",
          "email"
        ]
      },
      "InstructorUpdate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Laura Gomez",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura@universidad.edu",
            "format": "email"
          }
        },
        "minProperties": 1
      },
      "Instructor": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Laura Gomez",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura@universidad.edu",
            "format": "email"
          },
          "userId": {
            "type": "integer",
            "example": 1,
            "minimum": 1,
            "nullable": true
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "userId"
        ]
      },
      "PacienteInput": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "phone": {
            "type": "string",
            "example": "3001234567",
            "minLength": 1
          }
        },
        "required": [
          "name",
          "email",
          "phone"
        ]
      },
      "PacienteUpdate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "phone": {
            "type": "string",
            "example": "3001234567",
            "minLength": 1
          }
        },
        "minProperties": 1
      },
      "Paciente": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Karen Caicedo",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "karen@example.com",
            "format": "email"
          },
          "phone": {
            "type": "string",
            "example": "3001234567",
            "minLength": 1
          },
          "usuarioId": {
            "type": "integer",
            "example": 1,
            "minimum": 1,
            "nullable": true
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "phone",
          "usuarioId"
        ]
      },
      "DoctorInput": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Laura Medica",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura.medica@example.com",
            "format": "email"
          },
          "especialidadId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          }
        },
        "required": [
          "name",
          "email",
          "especialidadId"
        ]
      },
      "DoctorUpdate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Laura Medica",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura.medica@example.com",
            "format": "email"
          },
          "especialidadId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          }
        },
        "minProperties": 1
      },
      "Doctor": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Laura Medica",
            "minLength": 2
          },
          "email": {
            "type": "string",
            "example": "laura.medica@example.com",
            "format": "email"
          },
          "especialidadId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "usuarioId": {
            "type": "integer",
            "example": 1,
            "minimum": 1,
            "nullable": true
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "especialidadId",
          "usuarioId"
        ]
      },
      "EspecialidadInput": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Medicina general",
            "minLength": 2
          },
          "description": {
            "type": "string",
            "example": "Consulta de medicina general",
            "minLength": 1
          }
        },
        "required": [
          "name",
          "description"
        ]
      },
      "EspecialidadUpdate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "example": "Medicina general",
            "minLength": 2
          },
          "description": {
            "type": "string",
            "example": "Consulta de medicina general",
            "minLength": 1
          }
        },
        "minProperties": 1
      },
      "Especialidad": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "name": {
            "type": "string",
            "example": "Medicina general",
            "minLength": 2
          },
          "description": {
            "type": "string",
            "example": "Consulta de medicina general",
            "minLength": 1
          }
        },
        "required": [
          "id",
          "name",
          "description"
        ]
      },
      "CitaInput": {
        "type": "object",
        "properties": {
          "pacienteId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "doctorId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "fechaHora": {
            "type": "string",
            "example": "2027-01-15T09:00:00-05:00",
            "format": "date-time"
          }
        },
        "required": [
          "pacienteId",
          "fechaHora"
        ]
      },
      "CitaUpdate": {
        "type": "object",
        "properties": {
          "fechaHora": {
            "type": "string",
            "example": "2027-01-15T09:00:00-05:00",
            "format": "date-time"
          },
          "status": {
            "type": "string",
            "example": "PROGRAMADA",
            "enum": [
              "PROGRAMADA",
              "CANCELADA",
              "COMPLETADA"
            ]
          }
        },
        "minProperties": 1
      },
      "Cita": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "pacienteId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "doctorId": {
            "type": "integer",
            "example": 1,
            "minimum": 1
          },
          "fechaHora": {
            "type": "string",
            "example": "2027-01-15T09:00:00-05:00",
            "format": "date-time"
          },
          "status": {
            "type": "string",
            "example": "PROGRAMADA",
            "enum": [
              "PROGRAMADA",
              "CANCELADA",
              "COMPLETADA"
            ]
          },
          "createdAt": {
            "type": "string",
            "example": "2026-12-02T15:00:00Z",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "pacienteId",
          "doctorId",
          "fechaHora",
          "status",
          "createdAt"
        ]
      }
    },
    "parameters": {
      "IdParam": {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "integer",
          "minimum": 1
        },
        "description": "Identificador entero positivo"
      }
    },
    "responses": {
      "ValidationError": {
        "description": "Datos o JSON invalidos",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "VALIDATION_ERROR",
                "message": "Datos de entrada invalidos",
                "details": [
                  {
                    "campo": "name",
                    "mensaje": "name es obligatorio"
                  }
                ]
              }
            }
          }
        }
      },
      "Unauthorized": {
        "description": "Token ausente o invalido; credenciales incorrectas",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "TOKEN_MISSING",
                "message": "Token no proporcionado"
              }
            }
          }
        }
      },
      "Forbidden": {
        "description": "Rol o dueño no autorizado",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "FORBIDDEN_ROLE",
                "message": "No tienes permisos para esta accion"
              }
            }
          }
        }
      },
      "NotFound": {
        "description": "Recurso o ruta inexistente",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "DOCTOR_NOT_FOUND",
                "message": "Doctor no encontrado"
              }
            }
          }
        }
      },
      "Conflict": {
        "description": "Valor duplicado, horario ocupado o relacion incompatible",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "DUPLICATE",
                "message": "Ya existe un registro con ese valor unico"
              }
            }
          }
        }
      },
      "InternalError": {
        "description": "Error interno; sin stack en produccion",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "INTERNAL_ERROR",
                "message": "Error interno del servidor"
              }
            }
          }
        }
      },
      "DatabaseUnavailable": {
        "description": "Base de datos no disponible",
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/Error"
            },
            "example": {
              "error": {
                "code": "DATABASE_UNAVAILABLE",
                "message": "Servicio no disponible, intente mas tarde"
              }
            }
          }
        }
      }
    }
  },
  "paths": {
    "/health": {
      "get": {
        "summary": "Comprobar el servidor",
        "tags": [
          "Sistema"
        ],
        "responses": {
          "200": {
            "description": "Servidor activo",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "status": {
                      "type": "string",
                      "example": "ok"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/version": {
      "get": {
        "summary": "Consultar version",
        "tags": [
          "Sistema"
        ],
        "responses": {
          "200": {
            "description": "Version de la API",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "version": {
                      "type": "string",
                      "example": "2.0.0"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
},
  // Lee los comentarios TS incluso al ejecutar la version compilada desde dist.
  apis: [path.resolve(__dirname, '../../src/routes/*.ts').replace(/\\/g, '/') ]
});


// Cada pagina reutiliza el mismo contrato y muestra solo su modulo.
function documentoPorModulo(
  title: string,
  description: string,
  rutas: string[],
  esquemas: string[],
  etiquetas: string[],
  seguridad: 'bearerCitas' | 'bearerAuth'
) {
  const document = JSON.parse(JSON.stringify(swagger));
  document.info.title = title;
  document.info.description = description;
  document.paths = Object.fromEntries(
    Object.entries(document.paths).filter(([ruta]) =>
      rutas.some(base => ruta === base || ruta.startsWith(base + '/'))
    )
  );
  document.components.schemas = Object.fromEntries(
    Object.entries(document.components.schemas).filter(([name]) => esquemas.includes(name))
  );
  document.components.securitySchemes = {
    [seguridad]: document.components.securitySchemes[seguridad]
  };
  document.tags = etiquetas.map(name => ({ name }));
  return document;
}

export const swaggerCitas = documentoPorModulo(
  'CITAS — API de citas medicas',
  'Pacientes, doctores, especialidades y citas. Inicia sesion en /auth-citas/login y usa Authorize con bearerCitas.',
  ['/auth-citas', '/especialidades', '/doctores', '/pacientes', '/citas'],
  ['Error', 'UsuarioCita', 'Token', 'Login', 'RegisterPaciente', 'RegisterDoctor',
   'Especialidad', 'EspecialidadInput', 'EspecialidadUpdate',
   'Doctor', 'DoctorInput', 'DoctorUpdate',
   'Paciente', 'PacienteInput', 'PacienteUpdate', 'Cita', 'CitaInput', 'CitaUpdate'],
  ['Autenticacion medica', 'Especialidades', 'Doctores', 'Pacientes', 'Citas'],
  'bearerCitas'
);

export const swaggerAcademia = documentoPorModulo(
  'Academia — API del ejemplo de clase',
  'Cursos e instructores. Inicia sesion en /auth/login y usa Authorize con bearerAuth.',
  ['/auth', '/instructors', '/courses'],
  ['Error', 'User', 'Token', 'Login', 'Register', 'Instructor', 'InstructorInput',
   'InstructorUpdate', 'Course', 'CourseInput', 'CourseUpdate'],
  ['Autenticacion academia', 'Instructores', 'Cursos'],
  'bearerAuth'
);

swaggerAcademia.components.responses.NotFound.content['application/json'].example = {
  error: { code: 'COURSE_NOT_FOUND', message: 'Curso no encontrado' }
};
