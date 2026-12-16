/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/
(function(t) {
  typeof exports == "object" && typeof module < "u" ? module.exports = t() : typeof define == "function" && define.amd ? define([], t) : (typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : this).JSZip = t();
})(function() {
  return (function t(a, n, e) {
    function s(m, c) {
      if (!n[m]) {
        if (!a[m]) {
          var i = typeof require == "function" && require;
          if (!c && i) return i(m, !0);
          if (r) return r(m, !0);
          var f = new Error("Cannot find module '" + m + "'");
          throw f.code = "MODULE_NOT_FOUND", f;
        }
        var o = n[m] = { exports: {} };
        a[m][0].call(o.exports, function(x) {
          var d = a[m][1][x];
          return s(d || x);
        }, o, o.exports, t, a, n, e);
      }
      return n[m].exports;
    }
    for (var r = typeof require == "function" && require, l = 0; l < e.length; l++) s(e[l]);
    return s;
  })({ 1: [function(t, a, n) {
    var e = t("./utils"), s = t("./support"), r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    n.encode = function(l) {
      for (var m, c, i, f, o, x, d, y = [], u = 0, p = l.length, w = p, A = e.getTypeOf(l) !== "string"; u < l.length; ) w = p - u, i = A ? (m = l[u++], c = u < p ? l[u++] : 0, u < p ? l[u++] : 0) : (m = l.charCodeAt(u++), c = u < p ? l.charCodeAt(u++) : 0, u < p ? l.charCodeAt(u++) : 0), f = m >> 2, o = (3 & m) << 4 | c >> 4, x = 1 < w ? (15 & c) << 2 | i >> 6 : 64, d = 2 < w ? 63 & i : 64, y.push(r.charAt(f) + r.charAt(o) + r.charAt(x) + r.charAt(d));
      return y.join("");
    }, n.decode = function(l) {
      var m, c, i, f, o, x, d = 0, y = 0, u = "data:";
      if (l.substr(0, u.length) === u) throw new Error("Invalid base64 input, it looks like a data url.");
      var p, w = 3 * (l = l.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
      if (l.charAt(l.length - 1) === r.charAt(64) && w--, l.charAt(l.length - 2) === r.charAt(64) && w--, w % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
      for (p = s.uint8array ? new Uint8Array(0 | w) : new Array(0 | w); d < l.length; ) m = r.indexOf(l.charAt(d++)) << 2 | (f = r.indexOf(l.charAt(d++))) >> 4, c = (15 & f) << 4 | (o = r.indexOf(l.charAt(d++))) >> 2, i = (3 & o) << 6 | (x = r.indexOf(l.charAt(d++))), p[y++] = m, o !== 64 && (p[y++] = c), x !== 64 && (p[y++] = i);
      return p;
    };
  }, { "./support": 30, "./utils": 32 }], 2: [function(t, a, n) {
    var e = t("./external"), s = t("./stream/DataWorker"), r = t("./stream/Crc32Probe"), l = t("./stream/DataLengthProbe");
    function m(c, i, f, o, x) {
      this.compressedSize = c, this.uncompressedSize = i, this.crc32 = f, this.compression = o, this.compressedContent = x;
    }
    m.prototype = { getContentWorker: function() {
      var c = new s(e.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")), i = this;
      return c.on("end", function() {
        if (this.streamInfo.data_length !== i.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
      }), c;
    }, getCompressedWorker: function() {
      return new s(e.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
    } }, m.createWorkerFrom = function(c, i, f) {
      return c.pipe(new r()).pipe(new l("uncompressedSize")).pipe(i.compressWorker(f)).pipe(new l("compressedSize")).withStreamInfo("compression", i);
    }, a.exports = m;
  }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(t, a, n) {
    var e = t("./stream/GenericWorker");
    n.STORE = { magic: "\0\0", compressWorker: function() {
      return new e("STORE compression");
    }, uncompressWorker: function() {
      return new e("STORE decompression");
    } }, n.DEFLATE = t("./flate");
  }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(t, a, n) {
    var e = t("./utils"), s = (function() {
      for (var r, l = [], m = 0; m < 256; m++) {
        r = m;
        for (var c = 0; c < 8; c++) r = 1 & r ? 3988292384 ^ r >>> 1 : r >>> 1;
        l[m] = r;
      }
      return l;
    })();
    a.exports = function(r, l) {
      return r !== void 0 && r.length ? e.getTypeOf(r) !== "string" ? (function(m, c, i, f) {
        var o = s, x = f + i;
        m ^= -1;
        for (var d = f; d < x; d++) m = m >>> 8 ^ o[255 & (m ^ c[d])];
        return -1 ^ m;
      })(0 | l, r, r.length, 0) : (function(m, c, i, f) {
        var o = s, x = f + i;
        m ^= -1;
        for (var d = f; d < x; d++) m = m >>> 8 ^ o[255 & (m ^ c.charCodeAt(d))];
        return -1 ^ m;
      })(0 | l, r, r.length, 0) : 0;
    };
  }, { "./utils": 32 }], 5: [function(t, a, n) {
    n.base64 = !1, n.binary = !1, n.dir = !1, n.createFolders = !0, n.date = null, n.compression = null, n.compressionOptions = null, n.comment = null, n.unixPermissions = null, n.dosPermissions = null;
  }, {}], 6: [function(t, a, n) {
    var e = null;
    e = typeof Promise < "u" ? Promise : t("lie"), a.exports = { Promise: e };
  }, { lie: 37 }], 7: [function(t, a, n) {
    var e = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", s = t("pako"), r = t("./utils"), l = t("./stream/GenericWorker"), m = e ? "uint8array" : "array";
    function c(i, f) {
      l.call(this, "FlateWorker/" + i), this._pako = null, this._pakoAction = i, this._pakoOptions = f, this.meta = {};
    }
    n.magic = "\b\0", r.inherits(c, l), c.prototype.processChunk = function(i) {
      this.meta = i.meta, this._pako === null && this._createPako(), this._pako.push(r.transformTo(m, i.data), !1);
    }, c.prototype.flush = function() {
      l.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
    }, c.prototype.cleanUp = function() {
      l.prototype.cleanUp.call(this), this._pako = null;
    }, c.prototype._createPako = function() {
      this._pako = new s[this._pakoAction]({ raw: !0, level: this._pakoOptions.level || -1 });
      var i = this;
      this._pako.onData = function(f) {
        i.push({ data: f, meta: i.meta });
      };
    }, n.compressWorker = function(i) {
      return new c("Deflate", i);
    }, n.uncompressWorker = function() {
      return new c("Inflate", {});
    };
  }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(t, a, n) {
    function e(o, x) {
      var d, y = "";
      for (d = 0; d < x; d++) y += String.fromCharCode(255 & o), o >>>= 8;
      return y;
    }
    function s(o, x, d, y, u, p) {
      var w, A, b = o.file, M = o.compression, v = p !== m.utf8encode, N = r.transformTo("string", p(b.name)), S = r.transformTo("string", m.utf8encode(b.name)), B = b.comment, F = r.transformTo("string", p(B)), L = r.transformTo("string", m.utf8encode(B)), j = S.length !== b.name.length, g = L.length !== B.length, P = "", I = "", E = "", Z = b.dir, T = b.date, q = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
      x && !d || (q.crc32 = o.crc32, q.compressedSize = o.compressedSize, q.uncompressedSize = o.uncompressedSize);
      var D = 0;
      x && (D |= 8), v || !j && !g || (D |= 2048);
      var C = 0, tt = 0;
      Z && (C |= 16), u === "UNIX" ? (tt = 798, C |= (function(J, dt) {
        var wt = J;
        return J || (wt = dt ? 16893 : 33204), (65535 & wt) << 16;
      })(b.unixPermissions, Z)) : (tt = 20, C |= (function(J) {
        return 63 & (J || 0);
      })(b.dosPermissions)), w = T.getUTCHours(), w <<= 6, w |= T.getUTCMinutes(), w <<= 5, w |= T.getUTCSeconds() / 2, A = T.getUTCFullYear() - 1980, A <<= 4, A |= T.getUTCMonth() + 1, A <<= 5, A |= T.getUTCDate(), j && (I = e(1, 1) + e(c(N), 4) + S, P += "up" + e(I.length, 2) + I), g && (E = e(1, 1) + e(c(F), 4) + L, P += "uc" + e(E.length, 2) + E);
      var Q = "";
      return Q += `
\0`, Q += e(D, 2), Q += M.magic, Q += e(w, 2), Q += e(A, 2), Q += e(q.crc32, 4), Q += e(q.compressedSize, 4), Q += e(q.uncompressedSize, 4), Q += e(N.length, 2), Q += e(P.length, 2), { fileRecord: i.LOCAL_FILE_HEADER + Q + N + P, dirRecord: i.CENTRAL_FILE_HEADER + e(tt, 2) + Q + e(F.length, 2) + "\0\0\0\0" + e(C, 4) + e(y, 4) + N + P + F };
    }
    var r = t("../utils"), l = t("../stream/GenericWorker"), m = t("../utf8"), c = t("../crc32"), i = t("../signature");
    function f(o, x, d, y) {
      l.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = x, this.zipPlatform = d, this.encodeFileName = y, this.streamFiles = o, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
    }
    r.inherits(f, l), f.prototype.push = function(o) {
      var x = o.meta.percent || 0, d = this.entriesCount, y = this._sources.length;
      this.accumulate ? this.contentBuffer.push(o) : (this.bytesWritten += o.data.length, l.prototype.push.call(this, { data: o.data, meta: { currentFile: this.currentFile, percent: d ? (x + 100 * (d - y - 1)) / d : 100 } }));
    }, f.prototype.openedSource = function(o) {
      this.currentSourceOffset = this.bytesWritten, this.currentFile = o.file.name;
      var x = this.streamFiles && !o.file.dir;
      if (x) {
        var d = s(o, x, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
        this.push({ data: d.fileRecord, meta: { percent: 0 } });
      } else this.accumulate = !0;
    }, f.prototype.closedSource = function(o) {
      this.accumulate = !1;
      var x = this.streamFiles && !o.file.dir, d = s(o, x, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
      if (this.dirRecords.push(d.dirRecord), x) this.push({ data: (function(y) {
        return i.DATA_DESCRIPTOR + e(y.crc32, 4) + e(y.compressedSize, 4) + e(y.uncompressedSize, 4);
      })(o), meta: { percent: 100 } });
      else for (this.push({ data: d.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
      this.currentFile = null;
    }, f.prototype.flush = function() {
      for (var o = this.bytesWritten, x = 0; x < this.dirRecords.length; x++) this.push({ data: this.dirRecords[x], meta: { percent: 100 } });
      var d = this.bytesWritten - o, y = (function(u, p, w, A, b) {
        var M = r.transformTo("string", b(A));
        return i.CENTRAL_DIRECTORY_END + "\0\0\0\0" + e(u, 2) + e(u, 2) + e(p, 4) + e(w, 4) + e(M.length, 2) + M;
      })(this.dirRecords.length, d, o, this.zipComment, this.encodeFileName);
      this.push({ data: y, meta: { percent: 100 } });
    }, f.prototype.prepareNextSource = function() {
      this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
    }, f.prototype.registerPrevious = function(o) {
      this._sources.push(o);
      var x = this;
      return o.on("data", function(d) {
        x.processChunk(d);
      }), o.on("end", function() {
        x.closedSource(x.previous.streamInfo), x._sources.length ? x.prepareNextSource() : x.end();
      }), o.on("error", function(d) {
        x.error(d);
      }), this;
    }, f.prototype.resume = function() {
      return !!l.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
    }, f.prototype.error = function(o) {
      var x = this._sources;
      if (!l.prototype.error.call(this, o)) return !1;
      for (var d = 0; d < x.length; d++) try {
        x[d].error(o);
      } catch {
      }
      return !0;
    }, f.prototype.lock = function() {
      l.prototype.lock.call(this);
      for (var o = this._sources, x = 0; x < o.length; x++) o[x].lock();
    }, a.exports = f;
  }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(t, a, n) {
    var e = t("../compressions"), s = t("./ZipFileWorker");
    n.generateWorker = function(r, l, m) {
      var c = new s(l.streamFiles, m, l.platform, l.encodeFileName), i = 0;
      try {
        r.forEach(function(f, o) {
          i++;
          var x = (function(p, w) {
            var A = p || w, b = e[A];
            if (!b) throw new Error(A + " is not a valid compression method !");
            return b;
          })(o.options.compression, l.compression), d = o.options.compressionOptions || l.compressionOptions || {}, y = o.dir, u = o.date;
          o._compressWorker(x, d).withStreamInfo("file", { name: f, dir: y, date: u, comment: o.comment || "", unixPermissions: o.unixPermissions, dosPermissions: o.dosPermissions }).pipe(c);
        }), c.entriesCount = i;
      } catch (f) {
        c.error(f);
      }
      return c;
    };
  }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(t, a, n) {
    function e() {
      if (!(this instanceof e)) return new e();
      if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
      this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
        var s = new e();
        for (var r in this) typeof this[r] != "function" && (s[r] = this[r]);
        return s;
      };
    }
    (e.prototype = t("./object")).loadAsync = t("./load"), e.support = t("./support"), e.defaults = t("./defaults"), e.version = "3.10.1", e.loadAsync = function(s, r) {
      return new e().loadAsync(s, r);
    }, e.external = t("./external"), a.exports = e;
  }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(t, a, n) {
    var e = t("./utils"), s = t("./external"), r = t("./utf8"), l = t("./zipEntries"), m = t("./stream/Crc32Probe"), c = t("./nodejsUtils");
    function i(f) {
      return new s.Promise(function(o, x) {
        var d = f.decompressed.getContentWorker().pipe(new m());
        d.on("error", function(y) {
          x(y);
        }).on("end", function() {
          d.streamInfo.crc32 !== f.decompressed.crc32 ? x(new Error("Corrupted zip : CRC32 mismatch")) : o();
        }).resume();
      });
    }
    a.exports = function(f, o) {
      var x = this;
      return o = e.extend(o || {}, { base64: !1, checkCRC32: !1, optimizedBinaryString: !1, createFolders: !1, decodeFileName: r.utf8decode }), c.isNode && c.isStream(f) ? s.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : e.prepareContent("the loaded zip file", f, !0, o.optimizedBinaryString, o.base64).then(function(d) {
        var y = new l(o);
        return y.load(d), y;
      }).then(function(d) {
        var y = [s.Promise.resolve(d)], u = d.files;
        if (o.checkCRC32) for (var p = 0; p < u.length; p++) y.push(i(u[p]));
        return s.Promise.all(y);
      }).then(function(d) {
        for (var y = d.shift(), u = y.files, p = 0; p < u.length; p++) {
          var w = u[p], A = w.fileNameStr, b = e.resolve(w.fileNameStr);
          x.file(b, w.decompressed, { binary: !0, optimizedBinaryString: !0, date: w.date, dir: w.dir, comment: w.fileCommentStr.length ? w.fileCommentStr : null, unixPermissions: w.unixPermissions, dosPermissions: w.dosPermissions, createFolders: o.createFolders }), w.dir || (x.file(b).unsafeOriginalName = A);
        }
        return y.zipComment.length && (x.comment = y.zipComment), x;
      });
    };
  }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(t, a, n) {
    var e = t("../utils"), s = t("../stream/GenericWorker");
    function r(l, m) {
      s.call(this, "Nodejs stream input adapter for " + l), this._upstreamEnded = !1, this._bindStream(m);
    }
    e.inherits(r, s), r.prototype._bindStream = function(l) {
      var m = this;
      (this._stream = l).pause(), l.on("data", function(c) {
        m.push({ data: c, meta: { percent: 0 } });
      }).on("error", function(c) {
        m.isPaused ? this.generatedError = c : m.error(c);
      }).on("end", function() {
        m.isPaused ? m._upstreamEnded = !0 : m.end();
      });
    }, r.prototype.pause = function() {
      return !!s.prototype.pause.call(this) && (this._stream.pause(), !0);
    }, r.prototype.resume = function() {
      return !!s.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
    }, a.exports = r;
  }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(t, a, n) {
    var e = t("readable-stream").Readable;
    function s(r, l, m) {
      e.call(this, l), this._helper = r;
      var c = this;
      r.on("data", function(i, f) {
        c.push(i) || c._helper.pause(), m && m(f);
      }).on("error", function(i) {
        c.emit("error", i);
      }).on("end", function() {
        c.push(null);
      });
    }
    t("../utils").inherits(s, e), s.prototype._read = function() {
      this._helper.resume();
    }, a.exports = s;
  }, { "../utils": 32, "readable-stream": 16 }], 14: [function(t, a, n) {
    a.exports = { isNode: typeof Buffer < "u", newBufferFrom: function(e, s) {
      if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e, s);
      if (typeof e == "number") throw new Error('The "data" argument must not be a number');
      return new Buffer(e, s);
    }, allocBuffer: function(e) {
      if (Buffer.alloc) return Buffer.alloc(e);
      var s = new Buffer(e);
      return s.fill(0), s;
    }, isBuffer: function(e) {
      return Buffer.isBuffer(e);
    }, isStream: function(e) {
      return e && typeof e.on == "function" && typeof e.pause == "function" && typeof e.resume == "function";
    } };
  }, {}], 15: [function(t, a, n) {
    function e(b, M, v) {
      var N, S = r.getTypeOf(M), B = r.extend(v || {}, c);
      B.date = B.date || /* @__PURE__ */ new Date(), B.compression !== null && (B.compression = B.compression.toUpperCase()), typeof B.unixPermissions == "string" && (B.unixPermissions = parseInt(B.unixPermissions, 8)), B.unixPermissions && 16384 & B.unixPermissions && (B.dir = !0), B.dosPermissions && 16 & B.dosPermissions && (B.dir = !0), B.dir && (b = u(b)), B.createFolders && (N = y(b)) && p.call(this, N, !0);
      var F = S === "string" && B.binary === !1 && B.base64 === !1;
      v && v.binary !== void 0 || (B.binary = !F), (M instanceof i && M.uncompressedSize === 0 || B.dir || !M || M.length === 0) && (B.base64 = !1, B.binary = !0, M = "", B.compression = "STORE", S = "string");
      var L = null;
      L = M instanceof i || M instanceof l ? M : x.isNode && x.isStream(M) ? new d(b, M) : r.prepareContent(b, M, B.binary, B.optimizedBinaryString, B.base64);
      var j = new f(b, L, B);
      this.files[b] = j;
    }
    var s = t("./utf8"), r = t("./utils"), l = t("./stream/GenericWorker"), m = t("./stream/StreamHelper"), c = t("./defaults"), i = t("./compressedObject"), f = t("./zipObject"), o = t("./generate"), x = t("./nodejsUtils"), d = t("./nodejs/NodejsStreamInputAdapter"), y = function(b) {
      b.slice(-1) === "/" && (b = b.substring(0, b.length - 1));
      var M = b.lastIndexOf("/");
      return 0 < M ? b.substring(0, M) : "";
    }, u = function(b) {
      return b.slice(-1) !== "/" && (b += "/"), b;
    }, p = function(b, M) {
      return M = M !== void 0 ? M : c.createFolders, b = u(b), this.files[b] || e.call(this, b, null, { dir: !0, createFolders: M }), this.files[b];
    };
    function w(b) {
      return Object.prototype.toString.call(b) === "[object RegExp]";
    }
    var A = { load: function() {
      throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    }, forEach: function(b) {
      var M, v, N;
      for (M in this.files) N = this.files[M], (v = M.slice(this.root.length, M.length)) && M.slice(0, this.root.length) === this.root && b(v, N);
    }, filter: function(b) {
      var M = [];
      return this.forEach(function(v, N) {
        b(v, N) && M.push(N);
      }), M;
    }, file: function(b, M, v) {
      if (arguments.length !== 1) return b = this.root + b, e.call(this, b, M, v), this;
      if (w(b)) {
        var N = b;
        return this.filter(function(B, F) {
          return !F.dir && N.test(B);
        });
      }
      var S = this.files[this.root + b];
      return S && !S.dir ? S : null;
    }, folder: function(b) {
      if (!b) return this;
      if (w(b)) return this.filter(function(S, B) {
        return B.dir && b.test(S);
      });
      var M = this.root + b, v = p.call(this, M), N = this.clone();
      return N.root = v.name, N;
    }, remove: function(b) {
      b = this.root + b;
      var M = this.files[b];
      if (M || (b.slice(-1) !== "/" && (b += "/"), M = this.files[b]), M && !M.dir) delete this.files[b];
      else for (var v = this.filter(function(S, B) {
        return B.name.slice(0, b.length) === b;
      }), N = 0; N < v.length; N++) delete this.files[v[N].name];
      return this;
    }, generate: function() {
      throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    }, generateInternalStream: function(b) {
      var M, v = {};
      try {
        if ((v = r.extend(b || {}, { streamFiles: !1, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: s.utf8encode })).type = v.type.toLowerCase(), v.compression = v.compression.toUpperCase(), v.type === "binarystring" && (v.type = "string"), !v.type) throw new Error("No output type specified.");
        r.checkSupport(v.type), v.platform !== "darwin" && v.platform !== "freebsd" && v.platform !== "linux" && v.platform !== "sunos" || (v.platform = "UNIX"), v.platform === "win32" && (v.platform = "DOS");
        var N = v.comment || this.comment || "";
        M = o.generateWorker(this, v, N);
      } catch (S) {
        (M = new l("error")).error(S);
      }
      return new m(M, v.type || "string", v.mimeType);
    }, generateAsync: function(b, M) {
      return this.generateInternalStream(b).accumulate(M);
    }, generateNodeStream: function(b, M) {
      return (b = b || {}).type || (b.type = "nodebuffer"), this.generateInternalStream(b).toNodejsStream(M);
    } };
    a.exports = A;
  }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(t, a, n) {
    a.exports = t("stream");
  }, { stream: void 0 }], 17: [function(t, a, n) {
    var e = t("./DataReader");
    function s(r) {
      e.call(this, r);
      for (var l = 0; l < this.data.length; l++) r[l] = 255 & r[l];
    }
    t("../utils").inherits(s, e), s.prototype.byteAt = function(r) {
      return this.data[this.zero + r];
    }, s.prototype.lastIndexOfSignature = function(r) {
      for (var l = r.charCodeAt(0), m = r.charCodeAt(1), c = r.charCodeAt(2), i = r.charCodeAt(3), f = this.length - 4; 0 <= f; --f) if (this.data[f] === l && this.data[f + 1] === m && this.data[f + 2] === c && this.data[f + 3] === i) return f - this.zero;
      return -1;
    }, s.prototype.readAndCheckSignature = function(r) {
      var l = r.charCodeAt(0), m = r.charCodeAt(1), c = r.charCodeAt(2), i = r.charCodeAt(3), f = this.readData(4);
      return l === f[0] && m === f[1] && c === f[2] && i === f[3];
    }, s.prototype.readData = function(r) {
      if (this.checkOffset(r), r === 0) return [];
      var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
      return this.index += r, l;
    }, a.exports = s;
  }, { "../utils": 32, "./DataReader": 18 }], 18: [function(t, a, n) {
    var e = t("../utils");
    function s(r) {
      this.data = r, this.length = r.length, this.index = 0, this.zero = 0;
    }
    s.prototype = { checkOffset: function(r) {
      this.checkIndex(this.index + r);
    }, checkIndex: function(r) {
      if (this.length < this.zero + r || r < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + r + "). Corrupted zip ?");
    }, setIndex: function(r) {
      this.checkIndex(r), this.index = r;
    }, skip: function(r) {
      this.setIndex(this.index + r);
    }, byteAt: function() {
    }, readInt: function(r) {
      var l, m = 0;
      for (this.checkOffset(r), l = this.index + r - 1; l >= this.index; l--) m = (m << 8) + this.byteAt(l);
      return this.index += r, m;
    }, readString: function(r) {
      return e.transformTo("string", this.readData(r));
    }, readData: function() {
    }, lastIndexOfSignature: function() {
    }, readAndCheckSignature: function() {
    }, readDate: function() {
      var r = this.readInt(4);
      return new Date(Date.UTC(1980 + (r >> 25 & 127), (r >> 21 & 15) - 1, r >> 16 & 31, r >> 11 & 31, r >> 5 & 63, (31 & r) << 1));
    } }, a.exports = s;
  }, { "../utils": 32 }], 19: [function(t, a, n) {
    var e = t("./Uint8ArrayReader");
    function s(r) {
      e.call(this, r);
    }
    t("../utils").inherits(s, e), s.prototype.readData = function(r) {
      this.checkOffset(r);
      var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
      return this.index += r, l;
    }, a.exports = s;
  }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(t, a, n) {
    var e = t("./DataReader");
    function s(r) {
      e.call(this, r);
    }
    t("../utils").inherits(s, e), s.prototype.byteAt = function(r) {
      return this.data.charCodeAt(this.zero + r);
    }, s.prototype.lastIndexOfSignature = function(r) {
      return this.data.lastIndexOf(r) - this.zero;
    }, s.prototype.readAndCheckSignature = function(r) {
      return r === this.readData(4);
    }, s.prototype.readData = function(r) {
      this.checkOffset(r);
      var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
      return this.index += r, l;
    }, a.exports = s;
  }, { "../utils": 32, "./DataReader": 18 }], 21: [function(t, a, n) {
    var e = t("./ArrayReader");
    function s(r) {
      e.call(this, r);
    }
    t("../utils").inherits(s, e), s.prototype.readData = function(r) {
      if (this.checkOffset(r), r === 0) return new Uint8Array(0);
      var l = this.data.subarray(this.zero + this.index, this.zero + this.index + r);
      return this.index += r, l;
    }, a.exports = s;
  }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(t, a, n) {
    var e = t("../utils"), s = t("../support"), r = t("./ArrayReader"), l = t("./StringReader"), m = t("./NodeBufferReader"), c = t("./Uint8ArrayReader");
    a.exports = function(i) {
      var f = e.getTypeOf(i);
      return e.checkSupport(f), f !== "string" || s.uint8array ? f === "nodebuffer" ? new m(i) : s.uint8array ? new c(e.transformTo("uint8array", i)) : new r(e.transformTo("array", i)) : new l(i);
    };
  }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(t, a, n) {
    n.LOCAL_FILE_HEADER = "PK", n.CENTRAL_FILE_HEADER = "PK", n.CENTRAL_DIRECTORY_END = "PK", n.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", n.ZIP64_CENTRAL_DIRECTORY_END = "PK", n.DATA_DESCRIPTOR = "PK\x07\b";
  }, {}], 24: [function(t, a, n) {
    var e = t("./GenericWorker"), s = t("../utils");
    function r(l) {
      e.call(this, "ConvertWorker to " + l), this.destType = l;
    }
    s.inherits(r, e), r.prototype.processChunk = function(l) {
      this.push({ data: s.transformTo(this.destType, l.data), meta: l.meta });
    }, a.exports = r;
  }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(t, a, n) {
    var e = t("./GenericWorker"), s = t("../crc32");
    function r() {
      e.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
    }
    t("../utils").inherits(r, e), r.prototype.processChunk = function(l) {
      this.streamInfo.crc32 = s(l.data, this.streamInfo.crc32 || 0), this.push(l);
    }, a.exports = r;
  }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(t, a, n) {
    var e = t("../utils"), s = t("./GenericWorker");
    function r(l) {
      s.call(this, "DataLengthProbe for " + l), this.propName = l, this.withStreamInfo(l, 0);
    }
    e.inherits(r, s), r.prototype.processChunk = function(l) {
      if (l) {
        var m = this.streamInfo[this.propName] || 0;
        this.streamInfo[this.propName] = m + l.data.length;
      }
      s.prototype.processChunk.call(this, l);
    }, a.exports = r;
  }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(t, a, n) {
    var e = t("../utils"), s = t("./GenericWorker");
    function r(l) {
      s.call(this, "DataWorker");
      var m = this;
      this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, l.then(function(c) {
        m.dataIsReady = !0, m.data = c, m.max = c && c.length || 0, m.type = e.getTypeOf(c), m.isPaused || m._tickAndRepeat();
      }, function(c) {
        m.error(c);
      });
    }
    e.inherits(r, s), r.prototype.cleanUp = function() {
      s.prototype.cleanUp.call(this), this.data = null;
    }, r.prototype.resume = function() {
      return !!s.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, e.delay(this._tickAndRepeat, [], this)), !0);
    }, r.prototype._tickAndRepeat = function() {
      this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (e.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
    }, r.prototype._tick = function() {
      if (this.isPaused || this.isFinished) return !1;
      var l = null, m = Math.min(this.max, this.index + 16384);
      if (this.index >= this.max) return this.end();
      switch (this.type) {
        case "string":
          l = this.data.substring(this.index, m);
          break;
        case "uint8array":
          l = this.data.subarray(this.index, m);
          break;
        case "array":
        case "nodebuffer":
          l = this.data.slice(this.index, m);
      }
      return this.index = m, this.push({ data: l, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
    }, a.exports = r;
  }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(t, a, n) {
    function e(s) {
      this.name = s || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
    }
    e.prototype = { push: function(s) {
      this.emit("data", s);
    }, end: function() {
      if (this.isFinished) return !1;
      this.flush();
      try {
        this.emit("end"), this.cleanUp(), this.isFinished = !0;
      } catch (s) {
        this.emit("error", s);
      }
      return !0;
    }, error: function(s) {
      return !this.isFinished && (this.isPaused ? this.generatedError = s : (this.isFinished = !0, this.emit("error", s), this.previous && this.previous.error(s), this.cleanUp()), !0);
    }, on: function(s, r) {
      return this._listeners[s].push(r), this;
    }, cleanUp: function() {
      this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
    }, emit: function(s, r) {
      if (this._listeners[s]) for (var l = 0; l < this._listeners[s].length; l++) this._listeners[s][l].call(this, r);
    }, pipe: function(s) {
      return s.registerPrevious(this);
    }, registerPrevious: function(s) {
      if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
      this.streamInfo = s.streamInfo, this.mergeStreamInfo(), this.previous = s;
      var r = this;
      return s.on("data", function(l) {
        r.processChunk(l);
      }), s.on("end", function() {
        r.end();
      }), s.on("error", function(l) {
        r.error(l);
      }), this;
    }, pause: function() {
      return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
    }, resume: function() {
      if (!this.isPaused || this.isFinished) return !1;
      var s = this.isPaused = !1;
      return this.generatedError && (this.error(this.generatedError), s = !0), this.previous && this.previous.resume(), !s;
    }, flush: function() {
    }, processChunk: function(s) {
      this.push(s);
    }, withStreamInfo: function(s, r) {
      return this.extraStreamInfo[s] = r, this.mergeStreamInfo(), this;
    }, mergeStreamInfo: function() {
      for (var s in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, s) && (this.streamInfo[s] = this.extraStreamInfo[s]);
    }, lock: function() {
      if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
      this.isLocked = !0, this.previous && this.previous.lock();
    }, toString: function() {
      var s = "Worker " + this.name;
      return this.previous ? this.previous + " -> " + s : s;
    } }, a.exports = e;
  }, {}], 29: [function(t, a, n) {
    var e = t("../utils"), s = t("./ConvertWorker"), r = t("./GenericWorker"), l = t("../base64"), m = t("../support"), c = t("../external"), i = null;
    if (m.nodestream) try {
      i = t("../nodejs/NodejsStreamOutputAdapter");
    } catch {
    }
    function f(x, d) {
      return new c.Promise(function(y, u) {
        var p = [], w = x._internalType, A = x._outputType, b = x._mimeType;
        x.on("data", function(M, v) {
          p.push(M), d && d(v);
        }).on("error", function(M) {
          p = [], u(M);
        }).on("end", function() {
          try {
            var M = (function(v, N, S) {
              switch (v) {
                case "blob":
                  return e.newBlob(e.transformTo("arraybuffer", N), S);
                case "base64":
                  return l.encode(N);
                default:
                  return e.transformTo(v, N);
              }
            })(A, (function(v, N) {
              var S, B = 0, F = null, L = 0;
              for (S = 0; S < N.length; S++) L += N[S].length;
              switch (v) {
                case "string":
                  return N.join("");
                case "array":
                  return Array.prototype.concat.apply([], N);
                case "uint8array":
                  for (F = new Uint8Array(L), S = 0; S < N.length; S++) F.set(N[S], B), B += N[S].length;
                  return F;
                case "nodebuffer":
                  return Buffer.concat(N);
                default:
                  throw new Error("concat : unsupported type '" + v + "'");
              }
            })(w, p), b);
            y(M);
          } catch (v) {
            u(v);
          }
          p = [];
        }).resume();
      });
    }
    function o(x, d, y) {
      var u = d;
      switch (d) {
        case "blob":
        case "arraybuffer":
          u = "uint8array";
          break;
        case "base64":
          u = "string";
      }
      try {
        this._internalType = u, this._outputType = d, this._mimeType = y, e.checkSupport(u), this._worker = x.pipe(new s(u)), x.lock();
      } catch (p) {
        this._worker = new r("error"), this._worker.error(p);
      }
    }
    o.prototype = { accumulate: function(x) {
      return f(this, x);
    }, on: function(x, d) {
      var y = this;
      return x === "data" ? this._worker.on(x, function(u) {
        d.call(y, u.data, u.meta);
      }) : this._worker.on(x, function() {
        e.delay(d, arguments, y);
      }), this;
    }, resume: function() {
      return e.delay(this._worker.resume, [], this._worker), this;
    }, pause: function() {
      return this._worker.pause(), this;
    }, toNodejsStream: function(x) {
      if (e.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
      return new i(this, { objectMode: this._outputType !== "nodebuffer" }, x);
    } }, a.exports = o;
  }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(t, a, n) {
    if (n.base64 = !0, n.array = !0, n.string = !0, n.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", n.nodebuffer = typeof Buffer < "u", n.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") n.blob = !1;
    else {
      var e = new ArrayBuffer(0);
      try {
        n.blob = new Blob([e], { type: "application/zip" }).size === 0;
      } catch {
        try {
          var s = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
          s.append(e), n.blob = s.getBlob("application/zip").size === 0;
        } catch {
          n.blob = !1;
        }
      }
    }
    try {
      n.nodestream = !!t("readable-stream").Readable;
    } catch {
      n.nodestream = !1;
    }
  }, { "readable-stream": 16 }], 31: [function(t, a, n) {
    for (var e = t("./utils"), s = t("./support"), r = t("./nodejsUtils"), l = t("./stream/GenericWorker"), m = new Array(256), c = 0; c < 256; c++) m[c] = 252 <= c ? 6 : 248 <= c ? 5 : 240 <= c ? 4 : 224 <= c ? 3 : 192 <= c ? 2 : 1;
    m[254] = m[254] = 1;
    function i() {
      l.call(this, "utf-8 decode"), this.leftOver = null;
    }
    function f() {
      l.call(this, "utf-8 encode");
    }
    n.utf8encode = function(o) {
      return s.nodebuffer ? r.newBufferFrom(o, "utf-8") : (function(x) {
        var d, y, u, p, w, A = x.length, b = 0;
        for (p = 0; p < A; p++) (64512 & (y = x.charCodeAt(p))) == 55296 && p + 1 < A && (64512 & (u = x.charCodeAt(p + 1))) == 56320 && (y = 65536 + (y - 55296 << 10) + (u - 56320), p++), b += y < 128 ? 1 : y < 2048 ? 2 : y < 65536 ? 3 : 4;
        for (d = s.uint8array ? new Uint8Array(b) : new Array(b), p = w = 0; w < b; p++) (64512 & (y = x.charCodeAt(p))) == 55296 && p + 1 < A && (64512 & (u = x.charCodeAt(p + 1))) == 56320 && (y = 65536 + (y - 55296 << 10) + (u - 56320), p++), y < 128 ? d[w++] = y : (y < 2048 ? d[w++] = 192 | y >>> 6 : (y < 65536 ? d[w++] = 224 | y >>> 12 : (d[w++] = 240 | y >>> 18, d[w++] = 128 | y >>> 12 & 63), d[w++] = 128 | y >>> 6 & 63), d[w++] = 128 | 63 & y);
        return d;
      })(o);
    }, n.utf8decode = function(o) {
      return s.nodebuffer ? e.transformTo("nodebuffer", o).toString("utf-8") : (function(x) {
        var d, y, u, p, w = x.length, A = new Array(2 * w);
        for (d = y = 0; d < w; ) if ((u = x[d++]) < 128) A[y++] = u;
        else if (4 < (p = m[u])) A[y++] = 65533, d += p - 1;
        else {
          for (u &= p === 2 ? 31 : p === 3 ? 15 : 7; 1 < p && d < w; ) u = u << 6 | 63 & x[d++], p--;
          1 < p ? A[y++] = 65533 : u < 65536 ? A[y++] = u : (u -= 65536, A[y++] = 55296 | u >> 10 & 1023, A[y++] = 56320 | 1023 & u);
        }
        return A.length !== y && (A.subarray ? A = A.subarray(0, y) : A.length = y), e.applyFromCharCode(A);
      })(o = e.transformTo(s.uint8array ? "uint8array" : "array", o));
    }, e.inherits(i, l), i.prototype.processChunk = function(o) {
      var x = e.transformTo(s.uint8array ? "uint8array" : "array", o.data);
      if (this.leftOver && this.leftOver.length) {
        if (s.uint8array) {
          var d = x;
          (x = new Uint8Array(d.length + this.leftOver.length)).set(this.leftOver, 0), x.set(d, this.leftOver.length);
        } else x = this.leftOver.concat(x);
        this.leftOver = null;
      }
      var y = (function(p, w) {
        var A;
        for ((w = w || p.length) > p.length && (w = p.length), A = w - 1; 0 <= A && (192 & p[A]) == 128; ) A--;
        return A < 0 || A === 0 ? w : A + m[p[A]] > w ? A : w;
      })(x), u = x;
      y !== x.length && (s.uint8array ? (u = x.subarray(0, y), this.leftOver = x.subarray(y, x.length)) : (u = x.slice(0, y), this.leftOver = x.slice(y, x.length))), this.push({ data: n.utf8decode(u), meta: o.meta });
    }, i.prototype.flush = function() {
      this.leftOver && this.leftOver.length && (this.push({ data: n.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
    }, n.Utf8DecodeWorker = i, e.inherits(f, l), f.prototype.processChunk = function(o) {
      this.push({ data: n.utf8encode(o.data), meta: o.meta });
    }, n.Utf8EncodeWorker = f;
  }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(t, a, n) {
    var e = t("./support"), s = t("./base64"), r = t("./nodejsUtils"), l = t("./external");
    function m(d) {
      return d;
    }
    function c(d, y) {
      for (var u = 0; u < d.length; ++u) y[u] = 255 & d.charCodeAt(u);
      return y;
    }
    t("setimmediate"), n.newBlob = function(d, y) {
      n.checkSupport("blob");
      try {
        return new Blob([d], { type: y });
      } catch {
        try {
          var u = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
          return u.append(d), u.getBlob(y);
        } catch {
          throw new Error("Bug : can't construct the Blob.");
        }
      }
    };
    var i = { stringifyByChunk: function(d, y, u) {
      var p = [], w = 0, A = d.length;
      if (A <= u) return String.fromCharCode.apply(null, d);
      for (; w < A; ) y === "array" || y === "nodebuffer" ? p.push(String.fromCharCode.apply(null, d.slice(w, Math.min(w + u, A)))) : p.push(String.fromCharCode.apply(null, d.subarray(w, Math.min(w + u, A)))), w += u;
      return p.join("");
    }, stringifyByChar: function(d) {
      for (var y = "", u = 0; u < d.length; u++) y += String.fromCharCode(d[u]);
      return y;
    }, applyCanBeUsed: { uint8array: (function() {
      try {
        return e.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
      } catch {
        return !1;
      }
    })(), nodebuffer: (function() {
      try {
        return e.nodebuffer && String.fromCharCode.apply(null, r.allocBuffer(1)).length === 1;
      } catch {
        return !1;
      }
    })() } };
    function f(d) {
      var y = 65536, u = n.getTypeOf(d), p = !0;
      if (u === "uint8array" ? p = i.applyCanBeUsed.uint8array : u === "nodebuffer" && (p = i.applyCanBeUsed.nodebuffer), p) for (; 1 < y; ) try {
        return i.stringifyByChunk(d, u, y);
      } catch {
        y = Math.floor(y / 2);
      }
      return i.stringifyByChar(d);
    }
    function o(d, y) {
      for (var u = 0; u < d.length; u++) y[u] = d[u];
      return y;
    }
    n.applyFromCharCode = f;
    var x = {};
    x.string = { string: m, array: function(d) {
      return c(d, new Array(d.length));
    }, arraybuffer: function(d) {
      return x.string.uint8array(d).buffer;
    }, uint8array: function(d) {
      return c(d, new Uint8Array(d.length));
    }, nodebuffer: function(d) {
      return c(d, r.allocBuffer(d.length));
    } }, x.array = { string: f, array: m, arraybuffer: function(d) {
      return new Uint8Array(d).buffer;
    }, uint8array: function(d) {
      return new Uint8Array(d);
    }, nodebuffer: function(d) {
      return r.newBufferFrom(d);
    } }, x.arraybuffer = { string: function(d) {
      return f(new Uint8Array(d));
    }, array: function(d) {
      return o(new Uint8Array(d), new Array(d.byteLength));
    }, arraybuffer: m, uint8array: function(d) {
      return new Uint8Array(d);
    }, nodebuffer: function(d) {
      return r.newBufferFrom(new Uint8Array(d));
    } }, x.uint8array = { string: f, array: function(d) {
      return o(d, new Array(d.length));
    }, arraybuffer: function(d) {
      return d.buffer;
    }, uint8array: m, nodebuffer: function(d) {
      return r.newBufferFrom(d);
    } }, x.nodebuffer = { string: f, array: function(d) {
      return o(d, new Array(d.length));
    }, arraybuffer: function(d) {
      return x.nodebuffer.uint8array(d).buffer;
    }, uint8array: function(d) {
      return o(d, new Uint8Array(d.length));
    }, nodebuffer: m }, n.transformTo = function(d, y) {
      if (y = y || "", !d) return y;
      n.checkSupport(d);
      var u = n.getTypeOf(y);
      return x[u][d](y);
    }, n.resolve = function(d) {
      for (var y = d.split("/"), u = [], p = 0; p < y.length; p++) {
        var w = y[p];
        w === "." || w === "" && p !== 0 && p !== y.length - 1 || (w === ".." ? u.pop() : u.push(w));
      }
      return u.join("/");
    }, n.getTypeOf = function(d) {
      return typeof d == "string" ? "string" : Object.prototype.toString.call(d) === "[object Array]" ? "array" : e.nodebuffer && r.isBuffer(d) ? "nodebuffer" : e.uint8array && d instanceof Uint8Array ? "uint8array" : e.arraybuffer && d instanceof ArrayBuffer ? "arraybuffer" : void 0;
    }, n.checkSupport = function(d) {
      if (!e[d.toLowerCase()]) throw new Error(d + " is not supported by this platform");
    }, n.MAX_VALUE_16BITS = 65535, n.MAX_VALUE_32BITS = -1, n.pretty = function(d) {
      var y, u, p = "";
      for (u = 0; u < (d || "").length; u++) p += "\\x" + ((y = d.charCodeAt(u)) < 16 ? "0" : "") + y.toString(16).toUpperCase();
      return p;
    }, n.delay = function(d, y, u) {
      setImmediate(function() {
        d.apply(u || null, y || []);
      });
    }, n.inherits = function(d, y) {
      function u() {
      }
      u.prototype = y.prototype, d.prototype = new u();
    }, n.extend = function() {
      var d, y, u = {};
      for (d = 0; d < arguments.length; d++) for (y in arguments[d]) Object.prototype.hasOwnProperty.call(arguments[d], y) && u[y] === void 0 && (u[y] = arguments[d][y]);
      return u;
    }, n.prepareContent = function(d, y, u, p, w) {
      return l.Promise.resolve(y).then(function(A) {
        return e.blob && (A instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(A)) !== -1) && typeof FileReader < "u" ? new l.Promise(function(b, M) {
          var v = new FileReader();
          v.onload = function(N) {
            b(N.target.result);
          }, v.onerror = function(N) {
            M(N.target.error);
          }, v.readAsArrayBuffer(A);
        }) : A;
      }).then(function(A) {
        var b = n.getTypeOf(A);
        return b ? (b === "arraybuffer" ? A = n.transformTo("uint8array", A) : b === "string" && (w ? A = s.decode(A) : u && p !== !0 && (A = (function(M) {
          return c(M, e.uint8array ? new Uint8Array(M.length) : new Array(M.length));
        })(A))), A) : l.Promise.reject(new Error("Can't read the data of '" + d + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
      });
    };
  }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(t, a, n) {
    var e = t("./reader/readerFor"), s = t("./utils"), r = t("./signature"), l = t("./zipEntry"), m = t("./support");
    function c(i) {
      this.files = [], this.loadOptions = i;
    }
    c.prototype = { checkSignature: function(i) {
      if (!this.reader.readAndCheckSignature(i)) {
        this.reader.index -= 4;
        var f = this.reader.readString(4);
        throw new Error("Corrupted zip or bug: unexpected signature (" + s.pretty(f) + ", expected " + s.pretty(i) + ")");
      }
    }, isSignature: function(i, f) {
      var o = this.reader.index;
      this.reader.setIndex(i);
      var x = this.reader.readString(4) === f;
      return this.reader.setIndex(o), x;
    }, readBlockEndOfCentral: function() {
      this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
      var i = this.reader.readData(this.zipCommentLength), f = m.uint8array ? "uint8array" : "array", o = s.transformTo(f, i);
      this.zipComment = this.loadOptions.decodeFileName(o);
    }, readBlockZip64EndOfCentral: function() {
      this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
      for (var i, f, o, x = this.zip64EndOfCentralSize - 44; 0 < x; ) i = this.reader.readInt(2), f = this.reader.readInt(4), o = this.reader.readData(f), this.zip64ExtensibleData[i] = { id: i, length: f, value: o };
    }, readBlockZip64EndOfCentralLocator: function() {
      if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
    }, readLocalFiles: function() {
      var i, f;
      for (i = 0; i < this.files.length; i++) f = this.files[i], this.reader.setIndex(f.localHeaderOffset), this.checkSignature(r.LOCAL_FILE_HEADER), f.readLocalPart(this.reader), f.handleUTF8(), f.processAttributes();
    }, readCentralDir: function() {
      var i;
      for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(r.CENTRAL_FILE_HEADER); ) (i = new l({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(i);
      if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
    }, readEndOfCentral: function() {
      var i = this.reader.lastIndexOfSignature(r.CENTRAL_DIRECTORY_END);
      if (i < 0) throw this.isSignature(0, r.LOCAL_FILE_HEADER) ? new Error("Corrupted zip: can't find end of central directory") : new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
      this.reader.setIndex(i);
      var f = i;
      if (this.checkSignature(r.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === s.MAX_VALUE_16BITS || this.diskWithCentralDirStart === s.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === s.MAX_VALUE_16BITS || this.centralDirRecords === s.MAX_VALUE_16BITS || this.centralDirSize === s.MAX_VALUE_32BITS || this.centralDirOffset === s.MAX_VALUE_32BITS) {
        if (this.zip64 = !0, (i = this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
        if (this.reader.setIndex(i), this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, r.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
        this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
      }
      var o = this.centralDirOffset + this.centralDirSize;
      this.zip64 && (o += 20, o += 12 + this.zip64EndOfCentralSize);
      var x = f - o;
      if (0 < x) this.isSignature(f, r.CENTRAL_FILE_HEADER) || (this.reader.zero = x);
      else if (x < 0) throw new Error("Corrupted zip: missing " + Math.abs(x) + " bytes.");
    }, prepareReader: function(i) {
      this.reader = e(i);
    }, load: function(i) {
      this.prepareReader(i), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
    } }, a.exports = c;
  }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(t, a, n) {
    var e = t("./reader/readerFor"), s = t("./utils"), r = t("./compressedObject"), l = t("./crc32"), m = t("./utf8"), c = t("./compressions"), i = t("./support");
    function f(o, x) {
      this.options = o, this.loadOptions = x;
    }
    f.prototype = { isEncrypted: function() {
      return (1 & this.bitFlag) == 1;
    }, useUTF8: function() {
      return (2048 & this.bitFlag) == 2048;
    }, readLocalPart: function(o) {
      var x, d;
      if (o.skip(22), this.fileNameLength = o.readInt(2), d = o.readInt(2), this.fileName = o.readData(this.fileNameLength), o.skip(d), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
      if ((x = (function(y) {
        for (var u in c) if (Object.prototype.hasOwnProperty.call(c, u) && c[u].magic === y) return c[u];
        return null;
      })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
      this.decompressed = new r(this.compressedSize, this.uncompressedSize, this.crc32, x, o.readData(this.compressedSize));
    }, readCentralPart: function(o) {
      this.versionMadeBy = o.readInt(2), o.skip(2), this.bitFlag = o.readInt(2), this.compressionMethod = o.readString(2), this.date = o.readDate(), this.crc32 = o.readInt(4), this.compressedSize = o.readInt(4), this.uncompressedSize = o.readInt(4);
      var x = o.readInt(2);
      if (this.extraFieldsLength = o.readInt(2), this.fileCommentLength = o.readInt(2), this.diskNumberStart = o.readInt(2), this.internalFileAttributes = o.readInt(2), this.externalFileAttributes = o.readInt(4), this.localHeaderOffset = o.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
      o.skip(x), this.readExtraFields(o), this.parseZIP64ExtraField(o), this.fileComment = o.readData(this.fileCommentLength);
    }, processAttributes: function() {
      this.unixPermissions = null, this.dosPermissions = null;
      var o = this.versionMadeBy >> 8;
      this.dir = !!(16 & this.externalFileAttributes), o == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), o == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
    }, parseZIP64ExtraField: function() {
      if (this.extraFields[1]) {
        var o = e(this.extraFields[1].value);
        this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = o.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = o.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = o.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = o.readInt(4));
      }
    }, readExtraFields: function(o) {
      var x, d, y, u = o.index + this.extraFieldsLength;
      for (this.extraFields || (this.extraFields = {}); o.index + 4 < u; ) x = o.readInt(2), d = o.readInt(2), y = o.readData(d), this.extraFields[x] = { id: x, length: d, value: y };
      o.setIndex(u);
    }, handleUTF8: function() {
      var o = i.uint8array ? "uint8array" : "array";
      if (this.useUTF8()) this.fileNameStr = m.utf8decode(this.fileName), this.fileCommentStr = m.utf8decode(this.fileComment);
      else {
        var x = this.findExtraFieldUnicodePath();
        if (x !== null) this.fileNameStr = x;
        else {
          var d = s.transformTo(o, this.fileName);
          this.fileNameStr = this.loadOptions.decodeFileName(d);
        }
        var y = this.findExtraFieldUnicodeComment();
        if (y !== null) this.fileCommentStr = y;
        else {
          var u = s.transformTo(o, this.fileComment);
          this.fileCommentStr = this.loadOptions.decodeFileName(u);
        }
      }
    }, findExtraFieldUnicodePath: function() {
      var o = this.extraFields[28789];
      if (o) {
        var x = e(o.value);
        return x.readInt(1) !== 1 || l(this.fileName) !== x.readInt(4) ? null : m.utf8decode(x.readData(o.length - 5));
      }
      return null;
    }, findExtraFieldUnicodeComment: function() {
      var o = this.extraFields[25461];
      if (o) {
        var x = e(o.value);
        return x.readInt(1) !== 1 || l(this.fileComment) !== x.readInt(4) ? null : m.utf8decode(x.readData(o.length - 5));
      }
      return null;
    } }, a.exports = f;
  }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(t, a, n) {
    function e(x, d, y) {
      this.name = x, this.dir = y.dir, this.date = y.date, this.comment = y.comment, this.unixPermissions = y.unixPermissions, this.dosPermissions = y.dosPermissions, this._data = d, this._dataBinary = y.binary, this.options = { compression: y.compression, compressionOptions: y.compressionOptions };
    }
    var s = t("./stream/StreamHelper"), r = t("./stream/DataWorker"), l = t("./utf8"), m = t("./compressedObject"), c = t("./stream/GenericWorker");
    e.prototype = { internalStream: function(x) {
      var d = null, y = "string";
      try {
        if (!x) throw new Error("No output type specified.");
        var u = (y = x.toLowerCase()) === "string" || y === "text";
        y !== "binarystring" && y !== "text" || (y = "string"), d = this._decompressWorker();
        var p = !this._dataBinary;
        p && !u && (d = d.pipe(new l.Utf8EncodeWorker())), !p && u && (d = d.pipe(new l.Utf8DecodeWorker()));
      } catch (w) {
        (d = new c("error")).error(w);
      }
      return new s(d, y, "");
    }, async: function(x, d) {
      return this.internalStream(x).accumulate(d);
    }, nodeStream: function(x, d) {
      return this.internalStream(x || "nodebuffer").toNodejsStream(d);
    }, _compressWorker: function(x, d) {
      if (this._data instanceof m && this._data.compression.magic === x.magic) return this._data.getCompressedWorker();
      var y = this._decompressWorker();
      return this._dataBinary || (y = y.pipe(new l.Utf8EncodeWorker())), m.createWorkerFrom(y, x, d);
    }, _decompressWorker: function() {
      return this._data instanceof m ? this._data.getContentWorker() : this._data instanceof c ? this._data : new r(this._data);
    } };
    for (var i = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], f = function() {
      throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    }, o = 0; o < i.length; o++) e.prototype[i[o]] = f;
    a.exports = e;
  }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(t, a, n) {
    (function(e) {
      var s, r, l = e.MutationObserver || e.WebKitMutationObserver;
      if (l) {
        var m = 0, c = new l(x), i = e.document.createTextNode("");
        c.observe(i, { characterData: !0 }), s = function() {
          i.data = m = ++m % 2;
        };
      } else if (e.setImmediate || e.MessageChannel === void 0) s = "document" in e && "onreadystatechange" in e.document.createElement("script") ? function() {
        var d = e.document.createElement("script");
        d.onreadystatechange = function() {
          x(), d.onreadystatechange = null, d.parentNode.removeChild(d), d = null;
        }, e.document.documentElement.appendChild(d);
      } : function() {
        setTimeout(x, 0);
      };
      else {
        var f = new e.MessageChannel();
        f.port1.onmessage = x, s = function() {
          f.port2.postMessage(0);
        };
      }
      var o = [];
      function x() {
        var d, y;
        r = !0;
        for (var u = o.length; u; ) {
          for (y = o, o = [], d = -1; ++d < u; ) y[d]();
          u = o.length;
        }
        r = !1;
      }
      a.exports = function(d) {
        o.push(d) !== 1 || r || s();
      };
    }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
  }, {}], 37: [function(t, a, n) {
    var e = t("immediate");
    function s() {
    }
    var r = {}, l = ["REJECTED"], m = ["FULFILLED"], c = ["PENDING"];
    function i(u) {
      if (typeof u != "function") throw new TypeError("resolver must be a function");
      this.state = c, this.queue = [], this.outcome = void 0, u !== s && d(this, u);
    }
    function f(u, p, w) {
      this.promise = u, typeof p == "function" && (this.onFulfilled = p, this.callFulfilled = this.otherCallFulfilled), typeof w == "function" && (this.onRejected = w, this.callRejected = this.otherCallRejected);
    }
    function o(u, p, w) {
      e(function() {
        var A;
        try {
          A = p(w);
        } catch (b) {
          return r.reject(u, b);
        }
        A === u ? r.reject(u, new TypeError("Cannot resolve promise with itself")) : r.resolve(u, A);
      });
    }
    function x(u) {
      var p = u && u.then;
      if (u && (typeof u == "object" || typeof u == "function") && typeof p == "function") return function() {
        p.apply(u, arguments);
      };
    }
    function d(u, p) {
      var w = !1;
      function A(v) {
        w || (w = !0, r.reject(u, v));
      }
      function b(v) {
        w || (w = !0, r.resolve(u, v));
      }
      var M = y(function() {
        p(b, A);
      });
      M.status === "error" && A(M.value);
    }
    function y(u, p) {
      var w = {};
      try {
        w.value = u(p), w.status = "success";
      } catch (A) {
        w.status = "error", w.value = A;
      }
      return w;
    }
    (a.exports = i).prototype.finally = function(u) {
      if (typeof u != "function") return this;
      var p = this.constructor;
      return this.then(function(w) {
        return p.resolve(u()).then(function() {
          return w;
        });
      }, function(w) {
        return p.resolve(u()).then(function() {
          throw w;
        });
      });
    }, i.prototype.catch = function(u) {
      return this.then(null, u);
    }, i.prototype.then = function(u, p) {
      if (typeof u != "function" && this.state === m || typeof p != "function" && this.state === l) return this;
      var w = new this.constructor(s);
      return this.state !== c ? o(w, this.state === m ? u : p, this.outcome) : this.queue.push(new f(w, u, p)), w;
    }, f.prototype.callFulfilled = function(u) {
      r.resolve(this.promise, u);
    }, f.prototype.otherCallFulfilled = function(u) {
      o(this.promise, this.onFulfilled, u);
    }, f.prototype.callRejected = function(u) {
      r.reject(this.promise, u);
    }, f.prototype.otherCallRejected = function(u) {
      o(this.promise, this.onRejected, u);
    }, r.resolve = function(u, p) {
      var w = y(x, p);
      if (w.status === "error") return r.reject(u, w.value);
      var A = w.value;
      if (A) d(u, A);
      else {
        u.state = m, u.outcome = p;
        for (var b = -1, M = u.queue.length; ++b < M; ) u.queue[b].callFulfilled(p);
      }
      return u;
    }, r.reject = function(u, p) {
      u.state = l, u.outcome = p;
      for (var w = -1, A = u.queue.length; ++w < A; ) u.queue[w].callRejected(p);
      return u;
    }, i.resolve = function(u) {
      return u instanceof this ? u : r.resolve(new this(s), u);
    }, i.reject = function(u) {
      var p = new this(s);
      return r.reject(p, u);
    }, i.all = function(u) {
      var p = this;
      if (Object.prototype.toString.call(u) !== "[object Array]") return this.reject(new TypeError("must be an array"));
      var w = u.length, A = !1;
      if (!w) return this.resolve([]);
      for (var b = new Array(w), M = 0, v = -1, N = new this(s); ++v < w; ) S(u[v], v);
      return N;
      function S(B, F) {
        p.resolve(B).then(function(L) {
          b[F] = L, ++M !== w || A || (A = !0, r.resolve(N, b));
        }, function(L) {
          A || (A = !0, r.reject(N, L));
        });
      }
    }, i.race = function(u) {
      var p = this;
      if (Object.prototype.toString.call(u) !== "[object Array]") return this.reject(new TypeError("must be an array"));
      var w = u.length, A = !1;
      if (!w) return this.resolve([]);
      for (var b = -1, M = new this(s); ++b < w; ) v = u[b], p.resolve(v).then(function(N) {
        A || (A = !0, r.resolve(M, N));
      }, function(N) {
        A || (A = !0, r.reject(M, N));
      });
      var v;
      return M;
    };
  }, { immediate: 36 }], 38: [function(t, a, n) {
    var e = {};
    (0, t("./lib/utils/common").assign)(e, t("./lib/deflate"), t("./lib/inflate"), t("./lib/zlib/constants")), a.exports = e;
  }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(t, a, n) {
    var e = t("./zlib/deflate"), s = t("./utils/common"), r = t("./utils/strings"), l = t("./zlib/messages"), m = t("./zlib/zstream"), c = Object.prototype.toString, i = 0, f = -1, o = 0, x = 8;
    function d(u) {
      if (!(this instanceof d)) return new d(u);
      this.options = s.assign({ level: f, method: x, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: o, to: "" }, u || {});
      var p = this.options;
      p.raw && 0 < p.windowBits ? p.windowBits = -p.windowBits : p.gzip && 0 < p.windowBits && p.windowBits < 16 && (p.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new m(), this.strm.avail_out = 0;
      var w = e.deflateInit2(this.strm, p.level, p.method, p.windowBits, p.memLevel, p.strategy);
      if (w !== i) throw new Error(l[w]);
      if (p.header && e.deflateSetHeader(this.strm, p.header), p.dictionary) {
        var A;
        if (A = typeof p.dictionary == "string" ? r.string2buf(p.dictionary) : c.call(p.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(p.dictionary) : p.dictionary, (w = e.deflateSetDictionary(this.strm, A)) !== i) throw new Error(l[w]);
        this._dict_set = !0;
      }
    }
    function y(u, p) {
      var w = new d(p);
      if (w.push(u, !0), w.err) throw w.msg || l[w.err];
      return w.result;
    }
    d.prototype.push = function(u, p) {
      var w, A, b = this.strm, M = this.options.chunkSize;
      if (this.ended) return !1;
      A = p === ~~p ? p : p === !0 ? 4 : 0, typeof u == "string" ? b.input = r.string2buf(u) : c.call(u) === "[object ArrayBuffer]" ? b.input = new Uint8Array(u) : b.input = u, b.next_in = 0, b.avail_in = b.input.length;
      do {
        if (b.avail_out === 0 && (b.output = new s.Buf8(M), b.next_out = 0, b.avail_out = M), (w = e.deflate(b, A)) !== 1 && w !== i) return this.onEnd(w), !(this.ended = !0);
        b.avail_out !== 0 && (b.avail_in !== 0 || A !== 4 && A !== 2) || (this.options.to === "string" ? this.onData(r.buf2binstring(s.shrinkBuf(b.output, b.next_out))) : this.onData(s.shrinkBuf(b.output, b.next_out)));
      } while ((0 < b.avail_in || b.avail_out === 0) && w !== 1);
      return A === 4 ? (w = e.deflateEnd(this.strm), this.onEnd(w), this.ended = !0, w === i) : A !== 2 || (this.onEnd(i), !(b.avail_out = 0));
    }, d.prototype.onData = function(u) {
      this.chunks.push(u);
    }, d.prototype.onEnd = function(u) {
      u === i && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = s.flattenChunks(this.chunks)), this.chunks = [], this.err = u, this.msg = this.strm.msg;
    }, n.Deflate = d, n.deflate = y, n.deflateRaw = function(u, p) {
      return (p = p || {}).raw = !0, y(u, p);
    }, n.gzip = function(u, p) {
      return (p = p || {}).gzip = !0, y(u, p);
    };
  }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(t, a, n) {
    var e = t("./zlib/inflate"), s = t("./utils/common"), r = t("./utils/strings"), l = t("./zlib/constants"), m = t("./zlib/messages"), c = t("./zlib/zstream"), i = t("./zlib/gzheader"), f = Object.prototype.toString;
    function o(d) {
      if (!(this instanceof o)) return new o(d);
      this.options = s.assign({ chunkSize: 16384, windowBits: 0, to: "" }, d || {});
      var y = this.options;
      y.raw && 0 <= y.windowBits && y.windowBits < 16 && (y.windowBits = -y.windowBits, y.windowBits === 0 && (y.windowBits = -15)), !(0 <= y.windowBits && y.windowBits < 16) || d && d.windowBits || (y.windowBits += 32), 15 < y.windowBits && y.windowBits < 48 && (15 & y.windowBits) == 0 && (y.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new c(), this.strm.avail_out = 0;
      var u = e.inflateInit2(this.strm, y.windowBits);
      if (u !== l.Z_OK) throw new Error(m[u]);
      this.header = new i(), e.inflateGetHeader(this.strm, this.header);
    }
    function x(d, y) {
      var u = new o(y);
      if (u.push(d, !0), u.err) throw u.msg || m[u.err];
      return u.result;
    }
    o.prototype.push = function(d, y) {
      var u, p, w, A, b, M, v = this.strm, N = this.options.chunkSize, S = this.options.dictionary, B = !1;
      if (this.ended) return !1;
      p = y === ~~y ? y : y === !0 ? l.Z_FINISH : l.Z_NO_FLUSH, typeof d == "string" ? v.input = r.binstring2buf(d) : f.call(d) === "[object ArrayBuffer]" ? v.input = new Uint8Array(d) : v.input = d, v.next_in = 0, v.avail_in = v.input.length;
      do {
        if (v.avail_out === 0 && (v.output = new s.Buf8(N), v.next_out = 0, v.avail_out = N), (u = e.inflate(v, l.Z_NO_FLUSH)) === l.Z_NEED_DICT && S && (M = typeof S == "string" ? r.string2buf(S) : f.call(S) === "[object ArrayBuffer]" ? new Uint8Array(S) : S, u = e.inflateSetDictionary(this.strm, M)), u === l.Z_BUF_ERROR && B === !0 && (u = l.Z_OK, B = !1), u !== l.Z_STREAM_END && u !== l.Z_OK) return this.onEnd(u), !(this.ended = !0);
        v.next_out && (v.avail_out !== 0 && u !== l.Z_STREAM_END && (v.avail_in !== 0 || p !== l.Z_FINISH && p !== l.Z_SYNC_FLUSH) || (this.options.to === "string" ? (w = r.utf8border(v.output, v.next_out), A = v.next_out - w, b = r.buf2string(v.output, w), v.next_out = A, v.avail_out = N - A, A && s.arraySet(v.output, v.output, w, A, 0), this.onData(b)) : this.onData(s.shrinkBuf(v.output, v.next_out)))), v.avail_in === 0 && v.avail_out === 0 && (B = !0);
      } while ((0 < v.avail_in || v.avail_out === 0) && u !== l.Z_STREAM_END);
      return u === l.Z_STREAM_END && (p = l.Z_FINISH), p === l.Z_FINISH ? (u = e.inflateEnd(this.strm), this.onEnd(u), this.ended = !0, u === l.Z_OK) : p !== l.Z_SYNC_FLUSH || (this.onEnd(l.Z_OK), !(v.avail_out = 0));
    }, o.prototype.onData = function(d) {
      this.chunks.push(d);
    }, o.prototype.onEnd = function(d) {
      d === l.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = s.flattenChunks(this.chunks)), this.chunks = [], this.err = d, this.msg = this.strm.msg;
    }, n.Inflate = o, n.inflate = x, n.inflateRaw = function(d, y) {
      return (y = y || {}).raw = !0, x(d, y);
    }, n.ungzip = x;
  }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(t, a, n) {
    var e = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
    n.assign = function(l) {
      for (var m = Array.prototype.slice.call(arguments, 1); m.length; ) {
        var c = m.shift();
        if (c) {
          if (typeof c != "object") throw new TypeError(c + "must be non-object");
          for (var i in c) c.hasOwnProperty(i) && (l[i] = c[i]);
        }
      }
      return l;
    }, n.shrinkBuf = function(l, m) {
      return l.length === m ? l : l.subarray ? l.subarray(0, m) : (l.length = m, l);
    };
    var s = { arraySet: function(l, m, c, i, f) {
      if (m.subarray && l.subarray) l.set(m.subarray(c, c + i), f);
      else for (var o = 0; o < i; o++) l[f + o] = m[c + o];
    }, flattenChunks: function(l) {
      var m, c, i, f, o, x;
      for (m = i = 0, c = l.length; m < c; m++) i += l[m].length;
      for (x = new Uint8Array(i), m = f = 0, c = l.length; m < c; m++) o = l[m], x.set(o, f), f += o.length;
      return x;
    } }, r = { arraySet: function(l, m, c, i, f) {
      for (var o = 0; o < i; o++) l[f + o] = m[c + o];
    }, flattenChunks: function(l) {
      return [].concat.apply([], l);
    } };
    n.setTyped = function(l) {
      l ? (n.Buf8 = Uint8Array, n.Buf16 = Uint16Array, n.Buf32 = Int32Array, n.assign(n, s)) : (n.Buf8 = Array, n.Buf16 = Array, n.Buf32 = Array, n.assign(n, r));
    }, n.setTyped(e);
  }, {}], 42: [function(t, a, n) {
    var e = t("./common"), s = !0, r = !0;
    try {
      String.fromCharCode.apply(null, [0]);
    } catch {
      s = !1;
    }
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch {
      r = !1;
    }
    for (var l = new e.Buf8(256), m = 0; m < 256; m++) l[m] = 252 <= m ? 6 : 248 <= m ? 5 : 240 <= m ? 4 : 224 <= m ? 3 : 192 <= m ? 2 : 1;
    function c(i, f) {
      if (f < 65537 && (i.subarray && r || !i.subarray && s)) return String.fromCharCode.apply(null, e.shrinkBuf(i, f));
      for (var o = "", x = 0; x < f; x++) o += String.fromCharCode(i[x]);
      return o;
    }
    l[254] = l[254] = 1, n.string2buf = function(i) {
      var f, o, x, d, y, u = i.length, p = 0;
      for (d = 0; d < u; d++) (64512 & (o = i.charCodeAt(d))) == 55296 && d + 1 < u && (64512 & (x = i.charCodeAt(d + 1))) == 56320 && (o = 65536 + (o - 55296 << 10) + (x - 56320), d++), p += o < 128 ? 1 : o < 2048 ? 2 : o < 65536 ? 3 : 4;
      for (f = new e.Buf8(p), d = y = 0; y < p; d++) (64512 & (o = i.charCodeAt(d))) == 55296 && d + 1 < u && (64512 & (x = i.charCodeAt(d + 1))) == 56320 && (o = 65536 + (o - 55296 << 10) + (x - 56320), d++), o < 128 ? f[y++] = o : (o < 2048 ? f[y++] = 192 | o >>> 6 : (o < 65536 ? f[y++] = 224 | o >>> 12 : (f[y++] = 240 | o >>> 18, f[y++] = 128 | o >>> 12 & 63), f[y++] = 128 | o >>> 6 & 63), f[y++] = 128 | 63 & o);
      return f;
    }, n.buf2binstring = function(i) {
      return c(i, i.length);
    }, n.binstring2buf = function(i) {
      for (var f = new e.Buf8(i.length), o = 0, x = f.length; o < x; o++) f[o] = i.charCodeAt(o);
      return f;
    }, n.buf2string = function(i, f) {
      var o, x, d, y, u = f || i.length, p = new Array(2 * u);
      for (o = x = 0; o < u; ) if ((d = i[o++]) < 128) p[x++] = d;
      else if (4 < (y = l[d])) p[x++] = 65533, o += y - 1;
      else {
        for (d &= y === 2 ? 31 : y === 3 ? 15 : 7; 1 < y && o < u; ) d = d << 6 | 63 & i[o++], y--;
        1 < y ? p[x++] = 65533 : d < 65536 ? p[x++] = d : (d -= 65536, p[x++] = 55296 | d >> 10 & 1023, p[x++] = 56320 | 1023 & d);
      }
      return c(p, x);
    }, n.utf8border = function(i, f) {
      var o;
      for ((f = f || i.length) > i.length && (f = i.length), o = f - 1; 0 <= o && (192 & i[o]) == 128; ) o--;
      return o < 0 || o === 0 ? f : o + l[i[o]] > f ? o : f;
    };
  }, { "./common": 41 }], 43: [function(t, a, n) {
    a.exports = function(e, s, r, l) {
      for (var m = 65535 & e | 0, c = e >>> 16 & 65535 | 0, i = 0; r !== 0; ) {
        for (r -= i = 2e3 < r ? 2e3 : r; c = c + (m = m + s[l++] | 0) | 0, --i; ) ;
        m %= 65521, c %= 65521;
      }
      return m | c << 16 | 0;
    };
  }, {}], 44: [function(t, a, n) {
    a.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
  }, {}], 45: [function(t, a, n) {
    var e = (function() {
      for (var s, r = [], l = 0; l < 256; l++) {
        s = l;
        for (var m = 0; m < 8; m++) s = 1 & s ? 3988292384 ^ s >>> 1 : s >>> 1;
        r[l] = s;
      }
      return r;
    })();
    a.exports = function(s, r, l, m) {
      var c = e, i = m + l;
      s ^= -1;
      for (var f = m; f < i; f++) s = s >>> 8 ^ c[255 & (s ^ r[f])];
      return -1 ^ s;
    };
  }, {}], 46: [function(t, a, n) {
    var e, s = t("../utils/common"), r = t("./trees"), l = t("./adler32"), m = t("./crc32"), c = t("./messages"), i = 0, f = 4, o = 0, x = -2, d = -1, y = 4, u = 2, p = 8, w = 9, A = 286, b = 30, M = 19, v = 2 * A + 1, N = 15, S = 3, B = 258, F = B + S + 1, L = 42, j = 113, g = 1, P = 2, I = 3, E = 4;
    function Z(h, H) {
      return h.msg = c[H], H;
    }
    function T(h) {
      return (h << 1) - (4 < h ? 9 : 0);
    }
    function q(h) {
      for (var H = h.length; 0 <= --H; ) h[H] = 0;
    }
    function D(h) {
      var H = h.state, z = H.pending;
      z > h.avail_out && (z = h.avail_out), z !== 0 && (s.arraySet(h.output, H.pending_buf, H.pending_out, z, h.next_out), h.next_out += z, H.pending_out += z, h.total_out += z, h.avail_out -= z, H.pending -= z, H.pending === 0 && (H.pending_out = 0));
    }
    function C(h, H) {
      r._tr_flush_block(h, 0 <= h.block_start ? h.block_start : -1, h.strstart - h.block_start, H), h.block_start = h.strstart, D(h.strm);
    }
    function tt(h, H) {
      h.pending_buf[h.pending++] = H;
    }
    function Q(h, H) {
      h.pending_buf[h.pending++] = H >>> 8 & 255, h.pending_buf[h.pending++] = 255 & H;
    }
    function J(h, H) {
      var z, k, R = h.max_chain_length, $ = h.strstart, U = h.prev_length, X = h.nice_match, O = h.strstart > h.w_size - F ? h.strstart - (h.w_size - F) : 0, Y = h.window, et = h.w_mask, at = h.prev, rt = h.strstart + B, yt = Y[$ + U - 1], _ = Y[$ + U];
      h.prev_length >= h.good_match && (R >>= 2), X > h.lookahead && (X = h.lookahead);
      do
        if (Y[(z = H) + U] === _ && Y[z + U - 1] === yt && Y[z] === Y[$] && Y[++z] === Y[$ + 1]) {
          $ += 2, z++;
          do
            ;
          while (Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && Y[++$] === Y[++z] && $ < rt);
          if (k = B - (rt - $), $ = rt - B, U < k) {
            if (h.match_start = H, X <= (U = k)) break;
            yt = Y[$ + U - 1], _ = Y[$ + U];
          }
        }
      while ((H = at[H & et]) > O && --R != 0);
      return U <= h.lookahead ? U : h.lookahead;
    }
    function dt(h) {
      var H, z, k, R, $, U, X, O, Y, et, at = h.w_size;
      do {
        if (R = h.window_size - h.lookahead - h.strstart, h.strstart >= at + (at - F)) {
          for (s.arraySet(h.window, h.window, at, at, 0), h.match_start -= at, h.strstart -= at, h.block_start -= at, H = z = h.hash_size; k = h.head[--H], h.head[H] = at <= k ? k - at : 0, --z; ) ;
          for (H = z = at; k = h.prev[--H], h.prev[H] = at <= k ? k - at : 0, --z; ) ;
          R += at;
        }
        if (h.strm.avail_in === 0) break;
        if (U = h.strm, X = h.window, O = h.strstart + h.lookahead, Y = R, et = void 0, et = U.avail_in, Y < et && (et = Y), z = et === 0 ? 0 : (U.avail_in -= et, s.arraySet(X, U.input, U.next_in, et, O), U.state.wrap === 1 ? U.adler = l(U.adler, X, et, O) : U.state.wrap === 2 && (U.adler = m(U.adler, X, et, O)), U.next_in += et, U.total_in += et, et), h.lookahead += z, h.lookahead + h.insert >= S) for ($ = h.strstart - h.insert, h.ins_h = h.window[$], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[$ + 1]) & h.hash_mask; h.insert && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[$ + S - 1]) & h.hash_mask, h.prev[$ & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = $, $++, h.insert--, !(h.lookahead + h.insert < S)); ) ;
      } while (h.lookahead < F && h.strm.avail_in !== 0);
    }
    function wt(h, H) {
      for (var z, k; ; ) {
        if (h.lookahead < F) {
          if (dt(h), h.lookahead < F && H === i) return g;
          if (h.lookahead === 0) break;
        }
        if (z = 0, h.lookahead >= S && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + S - 1]) & h.hash_mask, z = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), z !== 0 && h.strstart - z <= h.w_size - F && (h.match_length = J(h, z)), h.match_length >= S) if (k = r._tr_tally(h, h.strstart - h.match_start, h.match_length - S), h.lookahead -= h.match_length, h.match_length <= h.max_lazy_match && h.lookahead >= S) {
          for (h.match_length--; h.strstart++, h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + S - 1]) & h.hash_mask, z = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart, --h.match_length != 0; ) ;
          h.strstart++;
        } else h.strstart += h.match_length, h.match_length = 0, h.ins_h = h.window[h.strstart], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + 1]) & h.hash_mask;
        else k = r._tr_tally(h, 0, h.window[h.strstart]), h.lookahead--, h.strstart++;
        if (k && (C(h, !1), h.strm.avail_out === 0)) return g;
      }
      return h.insert = h.strstart < S - 1 ? h.strstart : S - 1, H === f ? (C(h, !0), h.strm.avail_out === 0 ? I : E) : h.last_lit && (C(h, !1), h.strm.avail_out === 0) ? g : P;
    }
    function mt(h, H) {
      for (var z, k, R; ; ) {
        if (h.lookahead < F) {
          if (dt(h), h.lookahead < F && H === i) return g;
          if (h.lookahead === 0) break;
        }
        if (z = 0, h.lookahead >= S && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + S - 1]) & h.hash_mask, z = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), h.prev_length = h.match_length, h.prev_match = h.match_start, h.match_length = S - 1, z !== 0 && h.prev_length < h.max_lazy_match && h.strstart - z <= h.w_size - F && (h.match_length = J(h, z), h.match_length <= 5 && (h.strategy === 1 || h.match_length === S && 4096 < h.strstart - h.match_start) && (h.match_length = S - 1)), h.prev_length >= S && h.match_length <= h.prev_length) {
          for (R = h.strstart + h.lookahead - S, k = r._tr_tally(h, h.strstart - 1 - h.prev_match, h.prev_length - S), h.lookahead -= h.prev_length - 1, h.prev_length -= 2; ++h.strstart <= R && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + S - 1]) & h.hash_mask, z = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), --h.prev_length != 0; ) ;
          if (h.match_available = 0, h.match_length = S - 1, h.strstart++, k && (C(h, !1), h.strm.avail_out === 0)) return g;
        } else if (h.match_available) {
          if ((k = r._tr_tally(h, 0, h.window[h.strstart - 1])) && C(h, !1), h.strstart++, h.lookahead--, h.strm.avail_out === 0) return g;
        } else h.match_available = 1, h.strstart++, h.lookahead--;
      }
      return h.match_available && (k = r._tr_tally(h, 0, h.window[h.strstart - 1]), h.match_available = 0), h.insert = h.strstart < S - 1 ? h.strstart : S - 1, H === f ? (C(h, !0), h.strm.avail_out === 0 ? I : E) : h.last_lit && (C(h, !1), h.strm.avail_out === 0) ? g : P;
    }
    function pt(h, H, z, k, R) {
      this.good_length = h, this.max_lazy = H, this.nice_length = z, this.max_chain = k, this.func = R;
    }
    function V() {
      this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = p, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new s.Buf16(2 * v), this.dyn_dtree = new s.Buf16(2 * (2 * b + 1)), this.bl_tree = new s.Buf16(2 * (2 * M + 1)), q(this.dyn_ltree), q(this.dyn_dtree), q(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new s.Buf16(N + 1), this.heap = new s.Buf16(2 * A + 1), q(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new s.Buf16(2 * A + 1), q(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
    }
    function K(h) {
      var H;
      return h && h.state ? (h.total_in = h.total_out = 0, h.data_type = u, (H = h.state).pending = 0, H.pending_out = 0, H.wrap < 0 && (H.wrap = -H.wrap), H.status = H.wrap ? L : j, h.adler = H.wrap === 2 ? 0 : 1, H.last_flush = i, r._tr_init(H), o) : Z(h, x);
    }
    function ht(h) {
      var H = K(h);
      return H === o && (function(z) {
        z.window_size = 2 * z.w_size, q(z.head), z.max_lazy_match = e[z.level].max_lazy, z.good_match = e[z.level].good_length, z.nice_match = e[z.level].nice_length, z.max_chain_length = e[z.level].max_chain, z.strstart = 0, z.block_start = 0, z.lookahead = 0, z.insert = 0, z.match_length = z.prev_length = S - 1, z.match_available = 0, z.ins_h = 0;
      })(h.state), H;
    }
    function ot(h, H, z, k, R, $) {
      if (!h) return x;
      var U = 1;
      if (H === d && (H = 6), k < 0 ? (U = 0, k = -k) : 15 < k && (U = 2, k -= 16), R < 1 || w < R || z !== p || k < 8 || 15 < k || H < 0 || 9 < H || $ < 0 || y < $) return Z(h, x);
      k === 8 && (k = 9);
      var X = new V();
      return (h.state = X).strm = h, X.wrap = U, X.gzhead = null, X.w_bits = k, X.w_size = 1 << X.w_bits, X.w_mask = X.w_size - 1, X.hash_bits = R + 7, X.hash_size = 1 << X.hash_bits, X.hash_mask = X.hash_size - 1, X.hash_shift = ~~((X.hash_bits + S - 1) / S), X.window = new s.Buf8(2 * X.w_size), X.head = new s.Buf16(X.hash_size), X.prev = new s.Buf16(X.w_size), X.lit_bufsize = 1 << R + 6, X.pending_buf_size = 4 * X.lit_bufsize, X.pending_buf = new s.Buf8(X.pending_buf_size), X.d_buf = 1 * X.lit_bufsize, X.l_buf = 3 * X.lit_bufsize, X.level = H, X.strategy = $, X.method = z, ht(h);
    }
    e = [new pt(0, 0, 0, 0, function(h, H) {
      var z = 65535;
      for (z > h.pending_buf_size - 5 && (z = h.pending_buf_size - 5); ; ) {
        if (h.lookahead <= 1) {
          if (dt(h), h.lookahead === 0 && H === i) return g;
          if (h.lookahead === 0) break;
        }
        h.strstart += h.lookahead, h.lookahead = 0;
        var k = h.block_start + z;
        if ((h.strstart === 0 || h.strstart >= k) && (h.lookahead = h.strstart - k, h.strstart = k, C(h, !1), h.strm.avail_out === 0) || h.strstart - h.block_start >= h.w_size - F && (C(h, !1), h.strm.avail_out === 0)) return g;
      }
      return h.insert = 0, H === f ? (C(h, !0), h.strm.avail_out === 0 ? I : E) : (h.strstart > h.block_start && (C(h, !1), h.strm.avail_out), g);
    }), new pt(4, 4, 8, 4, wt), new pt(4, 5, 16, 8, wt), new pt(4, 6, 32, 32, wt), new pt(4, 4, 16, 16, mt), new pt(8, 16, 32, 32, mt), new pt(8, 16, 128, 128, mt), new pt(8, 32, 128, 256, mt), new pt(32, 128, 258, 1024, mt), new pt(32, 258, 258, 4096, mt)], n.deflateInit = function(h, H) {
      return ot(h, H, p, 15, 8, 0);
    }, n.deflateInit2 = ot, n.deflateReset = ht, n.deflateResetKeep = K, n.deflateSetHeader = function(h, H) {
      return h && h.state ? h.state.wrap !== 2 ? x : (h.state.gzhead = H, o) : x;
    }, n.deflate = function(h, H) {
      var z, k, R, $;
      if (!h || !h.state || 5 < H || H < 0) return h ? Z(h, x) : x;
      if (k = h.state, !h.output || !h.input && h.avail_in !== 0 || k.status === 666 && H !== f) return Z(h, h.avail_out === 0 ? -5 : x);
      if (k.strm = h, z = k.last_flush, k.last_flush = H, k.status === L) if (k.wrap === 2) h.adler = 0, tt(k, 31), tt(k, 139), tt(k, 8), k.gzhead ? (tt(k, (k.gzhead.text ? 1 : 0) + (k.gzhead.hcrc ? 2 : 0) + (k.gzhead.extra ? 4 : 0) + (k.gzhead.name ? 8 : 0) + (k.gzhead.comment ? 16 : 0)), tt(k, 255 & k.gzhead.time), tt(k, k.gzhead.time >> 8 & 255), tt(k, k.gzhead.time >> 16 & 255), tt(k, k.gzhead.time >> 24 & 255), tt(k, k.level === 9 ? 2 : 2 <= k.strategy || k.level < 2 ? 4 : 0), tt(k, 255 & k.gzhead.os), k.gzhead.extra && k.gzhead.extra.length && (tt(k, 255 & k.gzhead.extra.length), tt(k, k.gzhead.extra.length >> 8 & 255)), k.gzhead.hcrc && (h.adler = m(h.adler, k.pending_buf, k.pending, 0)), k.gzindex = 0, k.status = 69) : (tt(k, 0), tt(k, 0), tt(k, 0), tt(k, 0), tt(k, 0), tt(k, k.level === 9 ? 2 : 2 <= k.strategy || k.level < 2 ? 4 : 0), tt(k, 3), k.status = j);
      else {
        var U = p + (k.w_bits - 8 << 4) << 8;
        U |= (2 <= k.strategy || k.level < 2 ? 0 : k.level < 6 ? 1 : k.level === 6 ? 2 : 3) << 6, k.strstart !== 0 && (U |= 32), U += 31 - U % 31, k.status = j, Q(k, U), k.strstart !== 0 && (Q(k, h.adler >>> 16), Q(k, 65535 & h.adler)), h.adler = 1;
      }
      if (k.status === 69) if (k.gzhead.extra) {
        for (R = k.pending; k.gzindex < (65535 & k.gzhead.extra.length) && (k.pending !== k.pending_buf_size || (k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), D(h), R = k.pending, k.pending !== k.pending_buf_size)); ) tt(k, 255 & k.gzhead.extra[k.gzindex]), k.gzindex++;
        k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), k.gzindex === k.gzhead.extra.length && (k.gzindex = 0, k.status = 73);
      } else k.status = 73;
      if (k.status === 73) if (k.gzhead.name) {
        R = k.pending;
        do {
          if (k.pending === k.pending_buf_size && (k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), D(h), R = k.pending, k.pending === k.pending_buf_size)) {
            $ = 1;
            break;
          }
          $ = k.gzindex < k.gzhead.name.length ? 255 & k.gzhead.name.charCodeAt(k.gzindex++) : 0, tt(k, $);
        } while ($ !== 0);
        k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), $ === 0 && (k.gzindex = 0, k.status = 91);
      } else k.status = 91;
      if (k.status === 91) if (k.gzhead.comment) {
        R = k.pending;
        do {
          if (k.pending === k.pending_buf_size && (k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), D(h), R = k.pending, k.pending === k.pending_buf_size)) {
            $ = 1;
            break;
          }
          $ = k.gzindex < k.gzhead.comment.length ? 255 & k.gzhead.comment.charCodeAt(k.gzindex++) : 0, tt(k, $);
        } while ($ !== 0);
        k.gzhead.hcrc && k.pending > R && (h.adler = m(h.adler, k.pending_buf, k.pending - R, R)), $ === 0 && (k.status = 103);
      } else k.status = 103;
      if (k.status === 103 && (k.gzhead.hcrc ? (k.pending + 2 > k.pending_buf_size && D(h), k.pending + 2 <= k.pending_buf_size && (tt(k, 255 & h.adler), tt(k, h.adler >> 8 & 255), h.adler = 0, k.status = j)) : k.status = j), k.pending !== 0) {
        if (D(h), h.avail_out === 0) return k.last_flush = -1, o;
      } else if (h.avail_in === 0 && T(H) <= T(z) && H !== f) return Z(h, -5);
      if (k.status === 666 && h.avail_in !== 0) return Z(h, -5);
      if (h.avail_in !== 0 || k.lookahead !== 0 || H !== i && k.status !== 666) {
        var X = k.strategy === 2 ? (function(O, Y) {
          for (var et; ; ) {
            if (O.lookahead === 0 && (dt(O), O.lookahead === 0)) {
              if (Y === i) return g;
              break;
            }
            if (O.match_length = 0, et = r._tr_tally(O, 0, O.window[O.strstart]), O.lookahead--, O.strstart++, et && (C(O, !1), O.strm.avail_out === 0)) return g;
          }
          return O.insert = 0, Y === f ? (C(O, !0), O.strm.avail_out === 0 ? I : E) : O.last_lit && (C(O, !1), O.strm.avail_out === 0) ? g : P;
        })(k, H) : k.strategy === 3 ? (function(O, Y) {
          for (var et, at, rt, yt, _ = O.window; ; ) {
            if (O.lookahead <= B) {
              if (dt(O), O.lookahead <= B && Y === i) return g;
              if (O.lookahead === 0) break;
            }
            if (O.match_length = 0, O.lookahead >= S && 0 < O.strstart && (at = _[rt = O.strstart - 1]) === _[++rt] && at === _[++rt] && at === _[++rt]) {
              yt = O.strstart + B;
              do
                ;
              while (at === _[++rt] && at === _[++rt] && at === _[++rt] && at === _[++rt] && at === _[++rt] && at === _[++rt] && at === _[++rt] && at === _[++rt] && rt < yt);
              O.match_length = B - (yt - rt), O.match_length > O.lookahead && (O.match_length = O.lookahead);
            }
            if (O.match_length >= S ? (et = r._tr_tally(O, 1, O.match_length - S), O.lookahead -= O.match_length, O.strstart += O.match_length, O.match_length = 0) : (et = r._tr_tally(O, 0, O.window[O.strstart]), O.lookahead--, O.strstart++), et && (C(O, !1), O.strm.avail_out === 0)) return g;
          }
          return O.insert = 0, Y === f ? (C(O, !0), O.strm.avail_out === 0 ? I : E) : O.last_lit && (C(O, !1), O.strm.avail_out === 0) ? g : P;
        })(k, H) : e[k.level].func(k, H);
        if (X !== I && X !== E || (k.status = 666), X === g || X === I) return h.avail_out === 0 && (k.last_flush = -1), o;
        if (X === P && (H === 1 ? r._tr_align(k) : H !== 5 && (r._tr_stored_block(k, 0, 0, !1), H === 3 && (q(k.head), k.lookahead === 0 && (k.strstart = 0, k.block_start = 0, k.insert = 0))), D(h), h.avail_out === 0)) return k.last_flush = -1, o;
      }
      return H !== f ? o : k.wrap <= 0 ? 1 : (k.wrap === 2 ? (tt(k, 255 & h.adler), tt(k, h.adler >> 8 & 255), tt(k, h.adler >> 16 & 255), tt(k, h.adler >> 24 & 255), tt(k, 255 & h.total_in), tt(k, h.total_in >> 8 & 255), tt(k, h.total_in >> 16 & 255), tt(k, h.total_in >> 24 & 255)) : (Q(k, h.adler >>> 16), Q(k, 65535 & h.adler)), D(h), 0 < k.wrap && (k.wrap = -k.wrap), k.pending !== 0 ? o : 1);
    }, n.deflateEnd = function(h) {
      var H;
      return h && h.state ? (H = h.state.status) !== L && H !== 69 && H !== 73 && H !== 91 && H !== 103 && H !== j && H !== 666 ? Z(h, x) : (h.state = null, H === j ? Z(h, -3) : o) : x;
    }, n.deflateSetDictionary = function(h, H) {
      var z, k, R, $, U, X, O, Y, et = H.length;
      if (!h || !h.state || ($ = (z = h.state).wrap) === 2 || $ === 1 && z.status !== L || z.lookahead) return x;
      for ($ === 1 && (h.adler = l(h.adler, H, et, 0)), z.wrap = 0, et >= z.w_size && ($ === 0 && (q(z.head), z.strstart = 0, z.block_start = 0, z.insert = 0), Y = new s.Buf8(z.w_size), s.arraySet(Y, H, et - z.w_size, z.w_size, 0), H = Y, et = z.w_size), U = h.avail_in, X = h.next_in, O = h.input, h.avail_in = et, h.next_in = 0, h.input = H, dt(z); z.lookahead >= S; ) {
        for (k = z.strstart, R = z.lookahead - (S - 1); z.ins_h = (z.ins_h << z.hash_shift ^ z.window[k + S - 1]) & z.hash_mask, z.prev[k & z.w_mask] = z.head[z.ins_h], z.head[z.ins_h] = k, k++, --R; ) ;
        z.strstart = k, z.lookahead = S - 1, dt(z);
      }
      return z.strstart += z.lookahead, z.block_start = z.strstart, z.insert = z.lookahead, z.lookahead = 0, z.match_length = z.prev_length = S - 1, z.match_available = 0, h.next_in = X, h.input = O, h.avail_in = U, z.wrap = $, o;
    }, n.deflateInfo = "pako deflate (from Nodeca project)";
  }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(t, a, n) {
    a.exports = function() {
      this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
    };
  }, {}], 48: [function(t, a, n) {
    a.exports = function(e, s) {
      var r, l, m, c, i, f, o, x, d, y, u, p, w, A, b, M, v, N, S, B, F, L, j, g, P;
      r = e.state, l = e.next_in, g = e.input, m = l + (e.avail_in - 5), c = e.next_out, P = e.output, i = c - (s - e.avail_out), f = c + (e.avail_out - 257), o = r.dmax, x = r.wsize, d = r.whave, y = r.wnext, u = r.window, p = r.hold, w = r.bits, A = r.lencode, b = r.distcode, M = (1 << r.lenbits) - 1, v = (1 << r.distbits) - 1;
      t: do {
        w < 15 && (p += g[l++] << w, w += 8, p += g[l++] << w, w += 8), N = A[p & M];
        a: for (; ; ) {
          if (p >>>= S = N >>> 24, w -= S, (S = N >>> 16 & 255) === 0) P[c++] = 65535 & N;
          else {
            if (!(16 & S)) {
              if ((64 & S) == 0) {
                N = A[(65535 & N) + (p & (1 << S) - 1)];
                continue a;
              }
              if (32 & S) {
                r.mode = 12;
                break t;
              }
              e.msg = "invalid literal/length code", r.mode = 30;
              break t;
            }
            B = 65535 & N, (S &= 15) && (w < S && (p += g[l++] << w, w += 8), B += p & (1 << S) - 1, p >>>= S, w -= S), w < 15 && (p += g[l++] << w, w += 8, p += g[l++] << w, w += 8), N = b[p & v];
            n: for (; ; ) {
              if (p >>>= S = N >>> 24, w -= S, !(16 & (S = N >>> 16 & 255))) {
                if ((64 & S) == 0) {
                  N = b[(65535 & N) + (p & (1 << S) - 1)];
                  continue n;
                }
                e.msg = "invalid distance code", r.mode = 30;
                break t;
              }
              if (F = 65535 & N, w < (S &= 15) && (p += g[l++] << w, (w += 8) < S && (p += g[l++] << w, w += 8)), o < (F += p & (1 << S) - 1)) {
                e.msg = "invalid distance too far back", r.mode = 30;
                break t;
              }
              if (p >>>= S, w -= S, (S = c - i) < F) {
                if (d < (S = F - S) && r.sane) {
                  e.msg = "invalid distance too far back", r.mode = 30;
                  break t;
                }
                if (j = u, (L = 0) === y) {
                  if (L += x - S, S < B) {
                    for (B -= S; P[c++] = u[L++], --S; ) ;
                    L = c - F, j = P;
                  }
                } else if (y < S) {
                  if (L += x + y - S, (S -= y) < B) {
                    for (B -= S; P[c++] = u[L++], --S; ) ;
                    if (L = 0, y < B) {
                      for (B -= S = y; P[c++] = u[L++], --S; ) ;
                      L = c - F, j = P;
                    }
                  }
                } else if (L += y - S, S < B) {
                  for (B -= S; P[c++] = u[L++], --S; ) ;
                  L = c - F, j = P;
                }
                for (; 2 < B; ) P[c++] = j[L++], P[c++] = j[L++], P[c++] = j[L++], B -= 3;
                B && (P[c++] = j[L++], 1 < B && (P[c++] = j[L++]));
              } else {
                for (L = c - F; P[c++] = P[L++], P[c++] = P[L++], P[c++] = P[L++], 2 < (B -= 3); ) ;
                B && (P[c++] = P[L++], 1 < B && (P[c++] = P[L++]));
              }
              break;
            }
          }
          break;
        }
      } while (l < m && c < f);
      l -= B = w >> 3, p &= (1 << (w -= B << 3)) - 1, e.next_in = l, e.next_out = c, e.avail_in = l < m ? m - l + 5 : 5 - (l - m), e.avail_out = c < f ? f - c + 257 : 257 - (c - f), r.hold = p, r.bits = w;
    };
  }, {}], 49: [function(t, a, n) {
    var e = t("../utils/common"), s = t("./adler32"), r = t("./crc32"), l = t("./inffast"), m = t("./inftrees"), c = 1, i = 2, f = 0, o = -2, x = 1, d = 852, y = 592;
    function u(L) {
      return (L >>> 24 & 255) + (L >>> 8 & 65280) + ((65280 & L) << 8) + ((255 & L) << 24);
    }
    function p() {
      this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new e.Buf16(320), this.work = new e.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
    }
    function w(L) {
      var j;
      return L && L.state ? (j = L.state, L.total_in = L.total_out = j.total = 0, L.msg = "", j.wrap && (L.adler = 1 & j.wrap), j.mode = x, j.last = 0, j.havedict = 0, j.dmax = 32768, j.head = null, j.hold = 0, j.bits = 0, j.lencode = j.lendyn = new e.Buf32(d), j.distcode = j.distdyn = new e.Buf32(y), j.sane = 1, j.back = -1, f) : o;
    }
    function A(L) {
      var j;
      return L && L.state ? ((j = L.state).wsize = 0, j.whave = 0, j.wnext = 0, w(L)) : o;
    }
    function b(L, j) {
      var g, P;
      return L && L.state ? (P = L.state, j < 0 ? (g = 0, j = -j) : (g = 1 + (j >> 4), j < 48 && (j &= 15)), j && (j < 8 || 15 < j) ? o : (P.window !== null && P.wbits !== j && (P.window = null), P.wrap = g, P.wbits = j, A(L))) : o;
    }
    function M(L, j) {
      var g, P;
      return L ? (P = new p(), (L.state = P).window = null, (g = b(L, j)) !== f && (L.state = null), g) : o;
    }
    var v, N, S = !0;
    function B(L) {
      if (S) {
        var j;
        for (v = new e.Buf32(512), N = new e.Buf32(32), j = 0; j < 144; ) L.lens[j++] = 8;
        for (; j < 256; ) L.lens[j++] = 9;
        for (; j < 280; ) L.lens[j++] = 7;
        for (; j < 288; ) L.lens[j++] = 8;
        for (m(c, L.lens, 0, 288, v, 0, L.work, { bits: 9 }), j = 0; j < 32; ) L.lens[j++] = 5;
        m(i, L.lens, 0, 32, N, 0, L.work, { bits: 5 }), S = !1;
      }
      L.lencode = v, L.lenbits = 9, L.distcode = N, L.distbits = 5;
    }
    function F(L, j, g, P) {
      var I, E = L.state;
      return E.window === null && (E.wsize = 1 << E.wbits, E.wnext = 0, E.whave = 0, E.window = new e.Buf8(E.wsize)), P >= E.wsize ? (e.arraySet(E.window, j, g - E.wsize, E.wsize, 0), E.wnext = 0, E.whave = E.wsize) : (P < (I = E.wsize - E.wnext) && (I = P), e.arraySet(E.window, j, g - P, I, E.wnext), (P -= I) ? (e.arraySet(E.window, j, g - P, P, 0), E.wnext = P, E.whave = E.wsize) : (E.wnext += I, E.wnext === E.wsize && (E.wnext = 0), E.whave < E.wsize && (E.whave += I))), 0;
    }
    n.inflateReset = A, n.inflateReset2 = b, n.inflateResetKeep = w, n.inflateInit = function(L) {
      return M(L, 15);
    }, n.inflateInit2 = M, n.inflate = function(L, j) {
      var g, P, I, E, Z, T, q, D, C, tt, Q, J, dt, wt, mt, pt, V, K, ht, ot, h, H, z, k, R = 0, $ = new e.Buf8(4), U = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      if (!L || !L.state || !L.output || !L.input && L.avail_in !== 0) return o;
      (g = L.state).mode === 12 && (g.mode = 13), Z = L.next_out, I = L.output, q = L.avail_out, E = L.next_in, P = L.input, T = L.avail_in, D = g.hold, C = g.bits, tt = T, Q = q, H = f;
      t: for (; ; ) switch (g.mode) {
        case x:
          if (g.wrap === 0) {
            g.mode = 13;
            break;
          }
          for (; C < 16; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if (2 & g.wrap && D === 35615) {
            $[g.check = 0] = 255 & D, $[1] = D >>> 8 & 255, g.check = r(g.check, $, 2, 0), C = D = 0, g.mode = 2;
            break;
          }
          if (g.flags = 0, g.head && (g.head.done = !1), !(1 & g.wrap) || (((255 & D) << 8) + (D >> 8)) % 31) {
            L.msg = "incorrect header check", g.mode = 30;
            break;
          }
          if ((15 & D) != 8) {
            L.msg = "unknown compression method", g.mode = 30;
            break;
          }
          if (C -= 4, h = 8 + (15 & (D >>>= 4)), g.wbits === 0) g.wbits = h;
          else if (h > g.wbits) {
            L.msg = "invalid window size", g.mode = 30;
            break;
          }
          g.dmax = 1 << h, L.adler = g.check = 1, g.mode = 512 & D ? 10 : 12, C = D = 0;
          break;
        case 2:
          for (; C < 16; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if (g.flags = D, (255 & g.flags) != 8) {
            L.msg = "unknown compression method", g.mode = 30;
            break;
          }
          if (57344 & g.flags) {
            L.msg = "unknown header flags set", g.mode = 30;
            break;
          }
          g.head && (g.head.text = D >> 8 & 1), 512 & g.flags && ($[0] = 255 & D, $[1] = D >>> 8 & 255, g.check = r(g.check, $, 2, 0)), C = D = 0, g.mode = 3;
        case 3:
          for (; C < 32; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          g.head && (g.head.time = D), 512 & g.flags && ($[0] = 255 & D, $[1] = D >>> 8 & 255, $[2] = D >>> 16 & 255, $[3] = D >>> 24 & 255, g.check = r(g.check, $, 4, 0)), C = D = 0, g.mode = 4;
        case 4:
          for (; C < 16; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          g.head && (g.head.xflags = 255 & D, g.head.os = D >> 8), 512 & g.flags && ($[0] = 255 & D, $[1] = D >>> 8 & 255, g.check = r(g.check, $, 2, 0)), C = D = 0, g.mode = 5;
        case 5:
          if (1024 & g.flags) {
            for (; C < 16; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            g.length = D, g.head && (g.head.extra_len = D), 512 & g.flags && ($[0] = 255 & D, $[1] = D >>> 8 & 255, g.check = r(g.check, $, 2, 0)), C = D = 0;
          } else g.head && (g.head.extra = null);
          g.mode = 6;
        case 6:
          if (1024 & g.flags && (T < (J = g.length) && (J = T), J && (g.head && (h = g.head.extra_len - g.length, g.head.extra || (g.head.extra = new Array(g.head.extra_len)), e.arraySet(g.head.extra, P, E, J, h)), 512 & g.flags && (g.check = r(g.check, P, J, E)), T -= J, E += J, g.length -= J), g.length)) break t;
          g.length = 0, g.mode = 7;
        case 7:
          if (2048 & g.flags) {
            if (T === 0) break t;
            for (J = 0; h = P[E + J++], g.head && h && g.length < 65536 && (g.head.name += String.fromCharCode(h)), h && J < T; ) ;
            if (512 & g.flags && (g.check = r(g.check, P, J, E)), T -= J, E += J, h) break t;
          } else g.head && (g.head.name = null);
          g.length = 0, g.mode = 8;
        case 8:
          if (4096 & g.flags) {
            if (T === 0) break t;
            for (J = 0; h = P[E + J++], g.head && h && g.length < 65536 && (g.head.comment += String.fromCharCode(h)), h && J < T; ) ;
            if (512 & g.flags && (g.check = r(g.check, P, J, E)), T -= J, E += J, h) break t;
          } else g.head && (g.head.comment = null);
          g.mode = 9;
        case 9:
          if (512 & g.flags) {
            for (; C < 16; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            if (D !== (65535 & g.check)) {
              L.msg = "header crc mismatch", g.mode = 30;
              break;
            }
            C = D = 0;
          }
          g.head && (g.head.hcrc = g.flags >> 9 & 1, g.head.done = !0), L.adler = g.check = 0, g.mode = 12;
          break;
        case 10:
          for (; C < 32; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          L.adler = g.check = u(D), C = D = 0, g.mode = 11;
        case 11:
          if (g.havedict === 0) return L.next_out = Z, L.avail_out = q, L.next_in = E, L.avail_in = T, g.hold = D, g.bits = C, 2;
          L.adler = g.check = 1, g.mode = 12;
        case 12:
          if (j === 5 || j === 6) break t;
        case 13:
          if (g.last) {
            D >>>= 7 & C, C -= 7 & C, g.mode = 27;
            break;
          }
          for (; C < 3; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          switch (g.last = 1 & D, C -= 1, 3 & (D >>>= 1)) {
            case 0:
              g.mode = 14;
              break;
            case 1:
              if (B(g), g.mode = 20, j !== 6) break;
              D >>>= 2, C -= 2;
              break t;
            case 2:
              g.mode = 17;
              break;
            case 3:
              L.msg = "invalid block type", g.mode = 30;
          }
          D >>>= 2, C -= 2;
          break;
        case 14:
          for (D >>>= 7 & C, C -= 7 & C; C < 32; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if ((65535 & D) != (D >>> 16 ^ 65535)) {
            L.msg = "invalid stored block lengths", g.mode = 30;
            break;
          }
          if (g.length = 65535 & D, C = D = 0, g.mode = 15, j === 6) break t;
        case 15:
          g.mode = 16;
        case 16:
          if (J = g.length) {
            if (T < J && (J = T), q < J && (J = q), J === 0) break t;
            e.arraySet(I, P, E, J, Z), T -= J, E += J, q -= J, Z += J, g.length -= J;
            break;
          }
          g.mode = 12;
          break;
        case 17:
          for (; C < 14; ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if (g.nlen = 257 + (31 & D), D >>>= 5, C -= 5, g.ndist = 1 + (31 & D), D >>>= 5, C -= 5, g.ncode = 4 + (15 & D), D >>>= 4, C -= 4, 286 < g.nlen || 30 < g.ndist) {
            L.msg = "too many length or distance symbols", g.mode = 30;
            break;
          }
          g.have = 0, g.mode = 18;
        case 18:
          for (; g.have < g.ncode; ) {
            for (; C < 3; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            g.lens[U[g.have++]] = 7 & D, D >>>= 3, C -= 3;
          }
          for (; g.have < 19; ) g.lens[U[g.have++]] = 0;
          if (g.lencode = g.lendyn, g.lenbits = 7, z = { bits: g.lenbits }, H = m(0, g.lens, 0, 19, g.lencode, 0, g.work, z), g.lenbits = z.bits, H) {
            L.msg = "invalid code lengths set", g.mode = 30;
            break;
          }
          g.have = 0, g.mode = 19;
        case 19:
          for (; g.have < g.nlen + g.ndist; ) {
            for (; pt = (R = g.lencode[D & (1 << g.lenbits) - 1]) >>> 16 & 255, V = 65535 & R, !((mt = R >>> 24) <= C); ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            if (V < 16) D >>>= mt, C -= mt, g.lens[g.have++] = V;
            else {
              if (V === 16) {
                for (k = mt + 2; C < k; ) {
                  if (T === 0) break t;
                  T--, D += P[E++] << C, C += 8;
                }
                if (D >>>= mt, C -= mt, g.have === 0) {
                  L.msg = "invalid bit length repeat", g.mode = 30;
                  break;
                }
                h = g.lens[g.have - 1], J = 3 + (3 & D), D >>>= 2, C -= 2;
              } else if (V === 17) {
                for (k = mt + 3; C < k; ) {
                  if (T === 0) break t;
                  T--, D += P[E++] << C, C += 8;
                }
                C -= mt, h = 0, J = 3 + (7 & (D >>>= mt)), D >>>= 3, C -= 3;
              } else {
                for (k = mt + 7; C < k; ) {
                  if (T === 0) break t;
                  T--, D += P[E++] << C, C += 8;
                }
                C -= mt, h = 0, J = 11 + (127 & (D >>>= mt)), D >>>= 7, C -= 7;
              }
              if (g.have + J > g.nlen + g.ndist) {
                L.msg = "invalid bit length repeat", g.mode = 30;
                break;
              }
              for (; J--; ) g.lens[g.have++] = h;
            }
          }
          if (g.mode === 30) break;
          if (g.lens[256] === 0) {
            L.msg = "invalid code -- missing end-of-block", g.mode = 30;
            break;
          }
          if (g.lenbits = 9, z = { bits: g.lenbits }, H = m(c, g.lens, 0, g.nlen, g.lencode, 0, g.work, z), g.lenbits = z.bits, H) {
            L.msg = "invalid literal/lengths set", g.mode = 30;
            break;
          }
          if (g.distbits = 6, g.distcode = g.distdyn, z = { bits: g.distbits }, H = m(i, g.lens, g.nlen, g.ndist, g.distcode, 0, g.work, z), g.distbits = z.bits, H) {
            L.msg = "invalid distances set", g.mode = 30;
            break;
          }
          if (g.mode = 20, j === 6) break t;
        case 20:
          g.mode = 21;
        case 21:
          if (6 <= T && 258 <= q) {
            L.next_out = Z, L.avail_out = q, L.next_in = E, L.avail_in = T, g.hold = D, g.bits = C, l(L, Q), Z = L.next_out, I = L.output, q = L.avail_out, E = L.next_in, P = L.input, T = L.avail_in, D = g.hold, C = g.bits, g.mode === 12 && (g.back = -1);
            break;
          }
          for (g.back = 0; pt = (R = g.lencode[D & (1 << g.lenbits) - 1]) >>> 16 & 255, V = 65535 & R, !((mt = R >>> 24) <= C); ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if (pt && (240 & pt) == 0) {
            for (K = mt, ht = pt, ot = V; pt = (R = g.lencode[ot + ((D & (1 << K + ht) - 1) >> K)]) >>> 16 & 255, V = 65535 & R, !(K + (mt = R >>> 24) <= C); ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            D >>>= K, C -= K, g.back += K;
          }
          if (D >>>= mt, C -= mt, g.back += mt, g.length = V, pt === 0) {
            g.mode = 26;
            break;
          }
          if (32 & pt) {
            g.back = -1, g.mode = 12;
            break;
          }
          if (64 & pt) {
            L.msg = "invalid literal/length code", g.mode = 30;
            break;
          }
          g.extra = 15 & pt, g.mode = 22;
        case 22:
          if (g.extra) {
            for (k = g.extra; C < k; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            g.length += D & (1 << g.extra) - 1, D >>>= g.extra, C -= g.extra, g.back += g.extra;
          }
          g.was = g.length, g.mode = 23;
        case 23:
          for (; pt = (R = g.distcode[D & (1 << g.distbits) - 1]) >>> 16 & 255, V = 65535 & R, !((mt = R >>> 24) <= C); ) {
            if (T === 0) break t;
            T--, D += P[E++] << C, C += 8;
          }
          if ((240 & pt) == 0) {
            for (K = mt, ht = pt, ot = V; pt = (R = g.distcode[ot + ((D & (1 << K + ht) - 1) >> K)]) >>> 16 & 255, V = 65535 & R, !(K + (mt = R >>> 24) <= C); ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            D >>>= K, C -= K, g.back += K;
          }
          if (D >>>= mt, C -= mt, g.back += mt, 64 & pt) {
            L.msg = "invalid distance code", g.mode = 30;
            break;
          }
          g.offset = V, g.extra = 15 & pt, g.mode = 24;
        case 24:
          if (g.extra) {
            for (k = g.extra; C < k; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            g.offset += D & (1 << g.extra) - 1, D >>>= g.extra, C -= g.extra, g.back += g.extra;
          }
          if (g.offset > g.dmax) {
            L.msg = "invalid distance too far back", g.mode = 30;
            break;
          }
          g.mode = 25;
        case 25:
          if (q === 0) break t;
          if (J = Q - q, g.offset > J) {
            if ((J = g.offset - J) > g.whave && g.sane) {
              L.msg = "invalid distance too far back", g.mode = 30;
              break;
            }
            dt = J > g.wnext ? (J -= g.wnext, g.wsize - J) : g.wnext - J, J > g.length && (J = g.length), wt = g.window;
          } else wt = I, dt = Z - g.offset, J = g.length;
          for (q < J && (J = q), q -= J, g.length -= J; I[Z++] = wt[dt++], --J; ) ;
          g.length === 0 && (g.mode = 21);
          break;
        case 26:
          if (q === 0) break t;
          I[Z++] = g.length, q--, g.mode = 21;
          break;
        case 27:
          if (g.wrap) {
            for (; C < 32; ) {
              if (T === 0) break t;
              T--, D |= P[E++] << C, C += 8;
            }
            if (Q -= q, L.total_out += Q, g.total += Q, Q && (L.adler = g.check = g.flags ? r(g.check, I, Q, Z - Q) : s(g.check, I, Q, Z - Q)), Q = q, (g.flags ? D : u(D)) !== g.check) {
              L.msg = "incorrect data check", g.mode = 30;
              break;
            }
            C = D = 0;
          }
          g.mode = 28;
        case 28:
          if (g.wrap && g.flags) {
            for (; C < 32; ) {
              if (T === 0) break t;
              T--, D += P[E++] << C, C += 8;
            }
            if (D !== (4294967295 & g.total)) {
              L.msg = "incorrect length check", g.mode = 30;
              break;
            }
            C = D = 0;
          }
          g.mode = 29;
        case 29:
          H = 1;
          break t;
        case 30:
          H = -3;
          break t;
        case 31:
          return -4;
        case 32:
        default:
          return o;
      }
      return L.next_out = Z, L.avail_out = q, L.next_in = E, L.avail_in = T, g.hold = D, g.bits = C, (g.wsize || Q !== L.avail_out && g.mode < 30 && (g.mode < 27 || j !== 4)) && F(L, L.output, L.next_out, Q - L.avail_out) ? (g.mode = 31, -4) : (tt -= L.avail_in, Q -= L.avail_out, L.total_in += tt, L.total_out += Q, g.total += Q, g.wrap && Q && (L.adler = g.check = g.flags ? r(g.check, I, Q, L.next_out - Q) : s(g.check, I, Q, L.next_out - Q)), L.data_type = g.bits + (g.last ? 64 : 0) + (g.mode === 12 ? 128 : 0) + (g.mode === 20 || g.mode === 15 ? 256 : 0), (tt == 0 && Q === 0 || j === 4) && H === f && (H = -5), H);
    }, n.inflateEnd = function(L) {
      if (!L || !L.state) return o;
      var j = L.state;
      return j.window && (j.window = null), L.state = null, f;
    }, n.inflateGetHeader = function(L, j) {
      var g;
      return L && L.state ? (2 & (g = L.state).wrap) == 0 ? o : ((g.head = j).done = !1, f) : o;
    }, n.inflateSetDictionary = function(L, j) {
      var g, P = j.length;
      return L && L.state ? (g = L.state).wrap !== 0 && g.mode !== 11 ? o : g.mode === 11 && s(1, j, P, 0) !== g.check ? -3 : F(L, j, P, P) ? (g.mode = 31, -4) : (g.havedict = 1, f) : o;
    }, n.inflateInfo = "pako inflate (from Nodeca project)";
  }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(t, a, n) {
    var e = t("../utils/common"), s = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], r = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], l = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], m = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
    a.exports = function(c, i, f, o, x, d, y, u) {
      var p, w, A, b, M, v, N, S, B, F = u.bits, L = 0, j = 0, g = 0, P = 0, I = 0, E = 0, Z = 0, T = 0, q = 0, D = 0, C = null, tt = 0, Q = new e.Buf16(16), J = new e.Buf16(16), dt = null, wt = 0;
      for (L = 0; L <= 15; L++) Q[L] = 0;
      for (j = 0; j < o; j++) Q[i[f + j]]++;
      for (I = F, P = 15; 1 <= P && Q[P] === 0; P--) ;
      if (P < I && (I = P), P === 0) return x[d++] = 20971520, x[d++] = 20971520, u.bits = 1, 0;
      for (g = 1; g < P && Q[g] === 0; g++) ;
      for (I < g && (I = g), L = T = 1; L <= 15; L++) if (T <<= 1, (T -= Q[L]) < 0) return -1;
      if (0 < T && (c === 0 || P !== 1)) return -1;
      for (J[1] = 0, L = 1; L < 15; L++) J[L + 1] = J[L] + Q[L];
      for (j = 0; j < o; j++) i[f + j] !== 0 && (y[J[i[f + j]]++] = j);
      if (v = c === 0 ? (C = dt = y, 19) : c === 1 ? (C = s, tt -= 257, dt = r, wt -= 257, 256) : (C = l, dt = m, -1), L = g, M = d, Z = j = D = 0, A = -1, b = (q = 1 << (E = I)) - 1, c === 1 && 852 < q || c === 2 && 592 < q) return 1;
      for (; ; ) {
        for (N = L - Z, B = y[j] < v ? (S = 0, y[j]) : y[j] > v ? (S = dt[wt + y[j]], C[tt + y[j]]) : (S = 96, 0), p = 1 << L - Z, g = w = 1 << E; x[M + (D >> Z) + (w -= p)] = N << 24 | S << 16 | B | 0, w !== 0; ) ;
        for (p = 1 << L - 1; D & p; ) p >>= 1;
        if (p !== 0 ? (D &= p - 1, D += p) : D = 0, j++, --Q[L] == 0) {
          if (L === P) break;
          L = i[f + y[j]];
        }
        if (I < L && (D & b) !== A) {
          for (Z === 0 && (Z = I), M += g, T = 1 << (E = L - Z); E + Z < P && !((T -= Q[E + Z]) <= 0); ) E++, T <<= 1;
          if (q += 1 << E, c === 1 && 852 < q || c === 2 && 592 < q) return 1;
          x[A = D & b] = I << 24 | E << 16 | M - d | 0;
        }
      }
      return D !== 0 && (x[M + D] = L - Z << 24 | 64 << 16 | 0), u.bits = I, 0;
    };
  }, { "../utils/common": 41 }], 51: [function(t, a, n) {
    a.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
  }, {}], 52: [function(t, a, n) {
    var e = t("../utils/common"), s = 0, r = 1;
    function l(R) {
      for (var $ = R.length; 0 <= --$; ) R[$] = 0;
    }
    var m = 0, c = 29, i = 256, f = i + 1 + c, o = 30, x = 19, d = 2 * f + 1, y = 15, u = 16, p = 7, w = 256, A = 16, b = 17, M = 18, v = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], N = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], S = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], B = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], F = new Array(2 * (f + 2));
    l(F);
    var L = new Array(2 * o);
    l(L);
    var j = new Array(512);
    l(j);
    var g = new Array(256);
    l(g);
    var P = new Array(c);
    l(P);
    var I, E, Z, T = new Array(o);
    function q(R, $, U, X, O) {
      this.static_tree = R, this.extra_bits = $, this.extra_base = U, this.elems = X, this.max_length = O, this.has_stree = R && R.length;
    }
    function D(R, $) {
      this.dyn_tree = R, this.max_code = 0, this.stat_desc = $;
    }
    function C(R) {
      return R < 256 ? j[R] : j[256 + (R >>> 7)];
    }
    function tt(R, $) {
      R.pending_buf[R.pending++] = 255 & $, R.pending_buf[R.pending++] = $ >>> 8 & 255;
    }
    function Q(R, $, U) {
      R.bi_valid > u - U ? (R.bi_buf |= $ << R.bi_valid & 65535, tt(R, R.bi_buf), R.bi_buf = $ >> u - R.bi_valid, R.bi_valid += U - u) : (R.bi_buf |= $ << R.bi_valid & 65535, R.bi_valid += U);
    }
    function J(R, $, U) {
      Q(R, U[2 * $], U[2 * $ + 1]);
    }
    function dt(R, $) {
      for (var U = 0; U |= 1 & R, R >>>= 1, U <<= 1, 0 < --$; ) ;
      return U >>> 1;
    }
    function wt(R, $, U) {
      var X, O, Y = new Array(y + 1), et = 0;
      for (X = 1; X <= y; X++) Y[X] = et = et + U[X - 1] << 1;
      for (O = 0; O <= $; O++) {
        var at = R[2 * O + 1];
        at !== 0 && (R[2 * O] = dt(Y[at]++, at));
      }
    }
    function mt(R) {
      var $;
      for ($ = 0; $ < f; $++) R.dyn_ltree[2 * $] = 0;
      for ($ = 0; $ < o; $++) R.dyn_dtree[2 * $] = 0;
      for ($ = 0; $ < x; $++) R.bl_tree[2 * $] = 0;
      R.dyn_ltree[2 * w] = 1, R.opt_len = R.static_len = 0, R.last_lit = R.matches = 0;
    }
    function pt(R) {
      8 < R.bi_valid ? tt(R, R.bi_buf) : 0 < R.bi_valid && (R.pending_buf[R.pending++] = R.bi_buf), R.bi_buf = 0, R.bi_valid = 0;
    }
    function V(R, $, U, X) {
      var O = 2 * $, Y = 2 * U;
      return R[O] < R[Y] || R[O] === R[Y] && X[$] <= X[U];
    }
    function K(R, $, U) {
      for (var X = R.heap[U], O = U << 1; O <= R.heap_len && (O < R.heap_len && V($, R.heap[O + 1], R.heap[O], R.depth) && O++, !V($, X, R.heap[O], R.depth)); ) R.heap[U] = R.heap[O], U = O, O <<= 1;
      R.heap[U] = X;
    }
    function ht(R, $, U) {
      var X, O, Y, et, at = 0;
      if (R.last_lit !== 0) for (; X = R.pending_buf[R.d_buf + 2 * at] << 8 | R.pending_buf[R.d_buf + 2 * at + 1], O = R.pending_buf[R.l_buf + at], at++, X === 0 ? J(R, O, $) : (J(R, (Y = g[O]) + i + 1, $), (et = v[Y]) !== 0 && Q(R, O -= P[Y], et), J(R, Y = C(--X), U), (et = N[Y]) !== 0 && Q(R, X -= T[Y], et)), at < R.last_lit; ) ;
      J(R, w, $);
    }
    function ot(R, $) {
      var U, X, O, Y = $.dyn_tree, et = $.stat_desc.static_tree, at = $.stat_desc.has_stree, rt = $.stat_desc.elems, yt = -1;
      for (R.heap_len = 0, R.heap_max = d, U = 0; U < rt; U++) Y[2 * U] !== 0 ? (R.heap[++R.heap_len] = yt = U, R.depth[U] = 0) : Y[2 * U + 1] = 0;
      for (; R.heap_len < 2; ) Y[2 * (O = R.heap[++R.heap_len] = yt < 2 ? ++yt : 0)] = 1, R.depth[O] = 0, R.opt_len--, at && (R.static_len -= et[2 * O + 1]);
      for ($.max_code = yt, U = R.heap_len >> 1; 1 <= U; U--) K(R, Y, U);
      for (O = rt; U = R.heap[1], R.heap[1] = R.heap[R.heap_len--], K(R, Y, 1), X = R.heap[1], R.heap[--R.heap_max] = U, R.heap[--R.heap_max] = X, Y[2 * O] = Y[2 * U] + Y[2 * X], R.depth[O] = (R.depth[U] >= R.depth[X] ? R.depth[U] : R.depth[X]) + 1, Y[2 * U + 1] = Y[2 * X + 1] = O, R.heap[1] = O++, K(R, Y, 1), 2 <= R.heap_len; ) ;
      R.heap[--R.heap_max] = R.heap[1], (function(_, W) {
        var nt, ct, ft, it, gt, ut, At = W.dyn_tree, bt = W.max_code, Lt = W.stat_desc.static_tree, Ft = W.stat_desc.has_stree, Zt = W.stat_desc.extra_bits, xa = W.stat_desc.extra_base, It = W.stat_desc.max_length, Bt = 0;
        for (it = 0; it <= y; it++) _.bl_count[it] = 0;
        for (At[2 * _.heap[_.heap_max] + 1] = 0, nt = _.heap_max + 1; nt < d; nt++) It < (it = At[2 * At[2 * (ct = _.heap[nt]) + 1] + 1] + 1) && (it = It, Bt++), At[2 * ct + 1] = it, bt < ct || (_.bl_count[it]++, gt = 0, xa <= ct && (gt = Zt[ct - xa]), ut = At[2 * ct], _.opt_len += ut * (it + gt), Ft && (_.static_len += ut * (Lt[2 * ct + 1] + gt)));
        if (Bt !== 0) {
          do {
            for (it = It - 1; _.bl_count[it] === 0; ) it--;
            _.bl_count[it]--, _.bl_count[it + 1] += 2, _.bl_count[It]--, Bt -= 2;
          } while (0 < Bt);
          for (it = It; it !== 0; it--) for (ct = _.bl_count[it]; ct !== 0; ) bt < (ft = _.heap[--nt]) || (At[2 * ft + 1] !== it && (_.opt_len += (it - At[2 * ft + 1]) * At[2 * ft], At[2 * ft + 1] = it), ct--);
        }
      })(R, $), wt(Y, yt, R.bl_count);
    }
    function h(R, $, U) {
      var X, O, Y = -1, et = $[1], at = 0, rt = 7, yt = 4;
      for (et === 0 && (rt = 138, yt = 3), $[2 * (U + 1) + 1] = 65535, X = 0; X <= U; X++) O = et, et = $[2 * (X + 1) + 1], ++at < rt && O === et || (at < yt ? R.bl_tree[2 * O] += at : O !== 0 ? (O !== Y && R.bl_tree[2 * O]++, R.bl_tree[2 * A]++) : at <= 10 ? R.bl_tree[2 * b]++ : R.bl_tree[2 * M]++, Y = O, yt = (at = 0) === et ? (rt = 138, 3) : O === et ? (rt = 6, 3) : (rt = 7, 4));
    }
    function H(R, $, U) {
      var X, O, Y = -1, et = $[1], at = 0, rt = 7, yt = 4;
      for (et === 0 && (rt = 138, yt = 3), X = 0; X <= U; X++) if (O = et, et = $[2 * (X + 1) + 1], !(++at < rt && O === et)) {
        if (at < yt) for (; J(R, O, R.bl_tree), --at != 0; ) ;
        else O !== 0 ? (O !== Y && (J(R, O, R.bl_tree), at--), J(R, A, R.bl_tree), Q(R, at - 3, 2)) : at <= 10 ? (J(R, b, R.bl_tree), Q(R, at - 3, 3)) : (J(R, M, R.bl_tree), Q(R, at - 11, 7));
        Y = O, yt = (at = 0) === et ? (rt = 138, 3) : O === et ? (rt = 6, 3) : (rt = 7, 4);
      }
    }
    l(T);
    var z = !1;
    function k(R, $, U, X) {
      Q(R, (m << 1) + (X ? 1 : 0), 3), (function(O, Y, et, at) {
        pt(O), tt(O, et), tt(O, ~et), e.arraySet(O.pending_buf, O.window, Y, et, O.pending), O.pending += et;
      })(R, $, U);
    }
    n._tr_init = function(R) {
      z || ((function() {
        var $, U, X, O, Y, et = new Array(y + 1);
        for (O = X = 0; O < c - 1; O++) for (P[O] = X, $ = 0; $ < 1 << v[O]; $++) g[X++] = O;
        for (g[X - 1] = O, O = Y = 0; O < 16; O++) for (T[O] = Y, $ = 0; $ < 1 << N[O]; $++) j[Y++] = O;
        for (Y >>= 7; O < o; O++) for (T[O] = Y << 7, $ = 0; $ < 1 << N[O] - 7; $++) j[256 + Y++] = O;
        for (U = 0; U <= y; U++) et[U] = 0;
        for ($ = 0; $ <= 143; ) F[2 * $ + 1] = 8, $++, et[8]++;
        for (; $ <= 255; ) F[2 * $ + 1] = 9, $++, et[9]++;
        for (; $ <= 279; ) F[2 * $ + 1] = 7, $++, et[7]++;
        for (; $ <= 287; ) F[2 * $ + 1] = 8, $++, et[8]++;
        for (wt(F, f + 1, et), $ = 0; $ < o; $++) L[2 * $ + 1] = 5, L[2 * $] = dt($, 5);
        I = new q(F, v, i + 1, f, y), E = new q(L, N, 0, o, y), Z = new q(new Array(0), S, 0, x, p);
      })(), z = !0), R.l_desc = new D(R.dyn_ltree, I), R.d_desc = new D(R.dyn_dtree, E), R.bl_desc = new D(R.bl_tree, Z), R.bi_buf = 0, R.bi_valid = 0, mt(R);
    }, n._tr_stored_block = k, n._tr_flush_block = function(R, $, U, X) {
      var O, Y, et = 0;
      0 < R.level ? (R.strm.data_type === 2 && (R.strm.data_type = (function(at) {
        var rt, yt = 4093624447;
        for (rt = 0; rt <= 31; rt++, yt >>>= 1) if (1 & yt && at.dyn_ltree[2 * rt] !== 0) return s;
        if (at.dyn_ltree[18] !== 0 || at.dyn_ltree[20] !== 0 || at.dyn_ltree[26] !== 0) return r;
        for (rt = 32; rt < i; rt++) if (at.dyn_ltree[2 * rt] !== 0) return r;
        return s;
      })(R)), ot(R, R.l_desc), ot(R, R.d_desc), et = (function(at) {
        var rt;
        for (h(at, at.dyn_ltree, at.l_desc.max_code), h(at, at.dyn_dtree, at.d_desc.max_code), ot(at, at.bl_desc), rt = x - 1; 3 <= rt && at.bl_tree[2 * B[rt] + 1] === 0; rt--) ;
        return at.opt_len += 3 * (rt + 1) + 5 + 5 + 4, rt;
      })(R), O = R.opt_len + 3 + 7 >>> 3, (Y = R.static_len + 3 + 7 >>> 3) <= O && (O = Y)) : O = Y = U + 5, U + 4 <= O && $ !== -1 ? k(R, $, U, X) : R.strategy === 4 || Y === O ? (Q(R, 2 + (X ? 1 : 0), 3), ht(R, F, L)) : (Q(R, 4 + (X ? 1 : 0), 3), (function(at, rt, yt, _) {
        var W;
        for (Q(at, rt - 257, 5), Q(at, yt - 1, 5), Q(at, _ - 4, 4), W = 0; W < _; W++) Q(at, at.bl_tree[2 * B[W] + 1], 3);
        H(at, at.dyn_ltree, rt - 1), H(at, at.dyn_dtree, yt - 1);
      })(R, R.l_desc.max_code + 1, R.d_desc.max_code + 1, et + 1), ht(R, R.dyn_ltree, R.dyn_dtree)), mt(R), X && pt(R);
    }, n._tr_tally = function(R, $, U) {
      return R.pending_buf[R.d_buf + 2 * R.last_lit] = $ >>> 8 & 255, R.pending_buf[R.d_buf + 2 * R.last_lit + 1] = 255 & $, R.pending_buf[R.l_buf + R.last_lit] = 255 & U, R.last_lit++, $ === 0 ? R.dyn_ltree[2 * U]++ : (R.matches++, $--, R.dyn_ltree[2 * (g[U] + i + 1)]++, R.dyn_dtree[2 * C($)]++), R.last_lit === R.lit_bufsize - 1;
    }, n._tr_align = function(R) {
      Q(R, 2, 3), J(R, w, F), (function($) {
        $.bi_valid === 16 ? (tt($, $.bi_buf), $.bi_buf = 0, $.bi_valid = 0) : 8 <= $.bi_valid && ($.pending_buf[$.pending++] = 255 & $.bi_buf, $.bi_buf >>= 8, $.bi_valid -= 8);
      })(R);
    };
  }, { "../utils/common": 41 }], 53: [function(t, a, n) {
    a.exports = function() {
      this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
    };
  }, {}], 54: [function(t, a, n) {
    (function(e) {
      (function(s, r) {
        if (!s.setImmediate) {
          var l, m, c, i, f = 1, o = {}, x = !1, d = s.document, y = Object.getPrototypeOf && Object.getPrototypeOf(s);
          y = y && y.setTimeout ? y : s, l = {}.toString.call(s.process) === "[object process]" ? function(A) {
            process.nextTick(function() {
              p(A);
            });
          } : (function() {
            if (s.postMessage && !s.importScripts) {
              var A = !0, b = s.onmessage;
              return s.onmessage = function() {
                A = !1;
              }, s.postMessage("", "*"), s.onmessage = b, A;
            }
          })() ? (i = "setImmediate$" + Math.random() + "$", s.addEventListener ? s.addEventListener("message", w, !1) : s.attachEvent("onmessage", w), function(A) {
            s.postMessage(i + A, "*");
          }) : s.MessageChannel ? ((c = new MessageChannel()).port1.onmessage = function(A) {
            p(A.data);
          }, function(A) {
            c.port2.postMessage(A);
          }) : d && "onreadystatechange" in d.createElement("script") ? (m = d.documentElement, function(A) {
            var b = d.createElement("script");
            b.onreadystatechange = function() {
              p(A), b.onreadystatechange = null, m.removeChild(b), b = null;
            }, m.appendChild(b);
          }) : function(A) {
            setTimeout(p, 0, A);
          }, y.setImmediate = function(A) {
            typeof A != "function" && (A = new Function("" + A));
            for (var b = new Array(arguments.length - 1), M = 0; M < b.length; M++) b[M] = arguments[M + 1];
            var v = { callback: A, args: b };
            return o[f] = v, l(f), f++;
          }, y.clearImmediate = u;
        }
        function u(A) {
          delete o[A];
        }
        function p(A) {
          if (x) setTimeout(p, 0, A);
          else {
            var b = o[A];
            if (b) {
              x = !0;
              try {
                (function(M) {
                  var v = M.callback, N = M.args;
                  switch (N.length) {
                    case 0:
                      v();
                      break;
                    case 1:
                      v(N[0]);
                      break;
                    case 2:
                      v(N[0], N[1]);
                      break;
                    case 3:
                      v(N[0], N[1], N[2]);
                      break;
                    default:
                      v.apply(r, N);
                  }
                })(b);
              } finally {
                u(A), x = !1;
              }
            }
          }
        }
        function w(A) {
          A.source === s && typeof A.data == "string" && A.data.indexOf(i) === 0 && p(+A.data.slice(i.length));
        }
      })(typeof self > "u" ? e === void 0 ? this : e : self);
    }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
  }, {}] }, {}, [10])(10);
});
const Qs = /* @__PURE__ */ JSON.parse('{"accentBorderCallout1":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 112500"},{"name":"adj4","fmla":"val -38333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]}]}]},"accentBorderCallout2":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 112500"},{"name":"adj6","fmla":"val -46667"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]}]}]},"accentBorderCallout3":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 100000"},{"name":"adj6","fmla":"val -16667"},{"name":"adj7","fmla":"val 112963"},{"name":"adj8","fmla":"val -8333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"},{"name":"y4","fmla":"*/ h adj7 100000"},{"name":"x4","fmla":"*/ w adj8 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]}]}]},"accentCallout1":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 112500"},{"name":"adj4","fmla":"val -38333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]}]}]},"accentCallout2":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 112500"},{"name":"adj6","fmla":"val -46667"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]}]}]},"accentCallout3":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 100000"},{"name":"adj6","fmla":"val -16667"},{"name":"adj7","fmla":"val 112963"},{"name":"adj8","fmla":"val -8333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"},{"name":"y4","fmla":"*/ h adj7 100000"},{"name":"x4","fmla":"*/ w adj8 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"Z"},{"c":"L","pts":[{"x":"x1","y":"b"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]}]}]},"actionButtonBackPrevious":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g11","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g11","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g11","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonBeginning":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1 8"},{"name":"g15","fmla":"*/ g13 1 4"},{"name":"g16","fmla":"+- g11 g14 0"},{"name":"g17","fmla":"+- g11 g15 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g17","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g16","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"L","pts":[{"x":"g16","y":"g10"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g17","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g16","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"L","pts":[{"x":"g16","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g17","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g16","y":"g9"}]},{"c":"L","pts":[{"x":"g16","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonBlank":{"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonDocument":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"dx1","fmla":"*/ ss 9 32"},{"name":"g11","fmla":"+- hc 0 dx1"},{"name":"g12","fmla":"+- hc dx1 0"},{"name":"g13","fmla":"*/ ss 3 16"},{"name":"g14","fmla":"+- g12 0 g13"},{"name":"g15","fmla":"+- g9 g13 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g14","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g15"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g14","y":"g9"}]},{"c":"L","pts":[{"x":"g14","y":"g15"}]},{"c":"L","pts":[{"x":"g12","y":"g15"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g14","y":"g9"}]},{"c":"L","pts":[{"x":"g14","y":"g15"}]},{"c":"L","pts":[{"x":"g12","y":"g15"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g14","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g15"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g12","y":"g15"}]},{"c":"L","pts":[{"x":"g14","y":"g15"}]},{"c":"L","pts":[{"x":"g14","y":"g9"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonEnd":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 3 4"},{"name":"g15","fmla":"*/ g13 7 8"},{"name":"g16","fmla":"+- g11 g14 0"},{"name":"g17","fmla":"+- g11 g15 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g16","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g17","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g17","y":"g10"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g16","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g17","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g17","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g16","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g17","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g9"}]},{"c":"L","pts":[{"x":"g12","y":"g10"}]},{"c":"L","pts":[{"x":"g17","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonForwardNext":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g12","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g12","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g12","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"g10"}]},{"c":"L","pts":[{"x":"g11","y":"g9"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonHelp":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1 7"},{"name":"g15","fmla":"*/ g13 3 14"},{"name":"g16","fmla":"*/ g13 2 7"},{"name":"g19","fmla":"*/ g13 3 7"},{"name":"g20","fmla":"*/ g13 4 7"},{"name":"g21","fmla":"*/ g13 17 28"},{"name":"g23","fmla":"*/ g13 21 28"},{"name":"g24","fmla":"*/ g13 11 14"},{"name":"g27","fmla":"+- g9 g16 0"},{"name":"g29","fmla":"+- g9 g21 0"},{"name":"g30","fmla":"+- g9 g23 0"},{"name":"g31","fmla":"+- g9 g24 0"},{"name":"g33","fmla":"+- g11 g15 0"},{"name":"g36","fmla":"+- g11 g19 0"},{"name":"g37","fmla":"+- g11 g20 0"},{"name":"g41","fmla":"*/ g13 1 14"},{"name":"g42","fmla":"*/ g13 3 28"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g33","y":"g27"}]},{"c":"A","wR":"g16","hR":"g16","stAng":"cd2","swAng":"cd2"},{"c":"A","wR":"g14","hR":"g15","stAng":"0","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g29"}]},{"c":"A","wR":"g14","hR":"g15","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"g14","hR":"g14","stAng":"0","swAng":"-10800000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g31"}]},{"c":"A","wR":"g42","hR":"g42","stAng":"3cd4","swAng":"21600000"},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g33","y":"g27"}]},{"c":"A","wR":"g16","hR":"g16","stAng":"cd2","swAng":"cd2"},{"c":"A","wR":"g14","hR":"g15","stAng":"0","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g29"}]},{"c":"A","wR":"g14","hR":"g15","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"g14","hR":"g14","stAng":"0","swAng":"-10800000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g31"}]},{"c":"A","wR":"g42","hR":"g42","stAng":"3cd4","swAng":"21600000"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g33","y":"g27"}]},{"c":"A","wR":"g16","hR":"g16","stAng":"cd2","swAng":"cd2"},{"c":"A","wR":"g14","hR":"g15","stAng":"0","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g30"}]},{"c":"L","pts":[{"x":"g36","y":"g29"}]},{"c":"A","wR":"g14","hR":"g15","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"g41","hR":"g42","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"g14","hR":"g14","stAng":"0","swAng":"-10800000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g31"}]},{"c":"A","wR":"g42","hR":"g42","stAng":"3cd4","swAng":"21600000"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonHome":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1 16"},{"name":"g15","fmla":"*/ g13 1 8"},{"name":"g16","fmla":"*/ g13 3 16"},{"name":"g17","fmla":"*/ g13 5 16"},{"name":"g18","fmla":"*/ g13 7 16"},{"name":"g19","fmla":"*/ g13 9 16"},{"name":"g20","fmla":"*/ g13 11 16"},{"name":"g21","fmla":"*/ g13 3 4"},{"name":"g22","fmla":"*/ g13 13 16"},{"name":"g23","fmla":"*/ g13 7 8"},{"name":"g24","fmla":"+- g9 g14 0"},{"name":"g25","fmla":"+- g9 g16 0"},{"name":"g26","fmla":"+- g9 g17 0"},{"name":"g27","fmla":"+- g9 g21 0"},{"name":"g28","fmla":"+- g11 g15 0"},{"name":"g29","fmla":"+- g11 g18 0"},{"name":"g30","fmla":"+- g11 g19 0"},{"name":"g31","fmla":"+- g11 g20 0"},{"name":"g32","fmla":"+- g11 g22 0"},{"name":"g33","fmla":"+- g11 g23 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"vc"}]},{"c":"L","pts":[{"x":"g28","y":"vc"}]},{"c":"L","pts":[{"x":"g28","y":"g10"}]},{"c":"L","pts":[{"x":"g33","y":"g10"}]},{"c":"L","pts":[{"x":"g33","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"vc"}]},{"c":"L","pts":[{"x":"g32","y":"g26"}]},{"c":"L","pts":[{"x":"g32","y":"g24"}]},{"c":"L","pts":[{"x":"g31","y":"g24"}]},{"c":"L","pts":[{"x":"g31","y":"g25"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g32","y":"g26"}]},{"c":"L","pts":[{"x":"g32","y":"g24"}]},{"c":"L","pts":[{"x":"g31","y":"g24"}]},{"c":"L","pts":[{"x":"g31","y":"g25"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g28","y":"vc"}]},{"c":"L","pts":[{"x":"g28","y":"g10"}]},{"c":"L","pts":[{"x":"g29","y":"g10"}]},{"c":"L","pts":[{"x":"g29","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g10"}]},{"c":"L","pts":[{"x":"g33","y":"g10"}]},{"c":"L","pts":[{"x":"g33","y":"vc"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"L","pts":[{"x":"g11","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"vc"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g29","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g10"}]},{"c":"L","pts":[{"x":"g29","y":"g10"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"L","pts":[{"x":"g31","y":"g25"}]},{"c":"L","pts":[{"x":"g31","y":"g24"}]},{"c":"L","pts":[{"x":"g32","y":"g24"}]},{"c":"L","pts":[{"x":"g32","y":"g26"}]},{"c":"L","pts":[{"x":"g12","y":"vc"}]},{"c":"L","pts":[{"x":"g33","y":"vc"}]},{"c":"L","pts":[{"x":"g33","y":"g10"}]},{"c":"L","pts":[{"x":"g28","y":"g10"}]},{"c":"L","pts":[{"x":"g28","y":"vc"}]},{"c":"L","pts":[{"x":"g11","y":"vc"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g31","y":"g25"}]},{"c":"L","pts":[{"x":"g32","y":"g26"}]},{"c":"M","pts":[{"x":"g33","y":"vc"}]},{"c":"L","pts":[{"x":"g28","y":"vc"}]},{"c":"M","pts":[{"x":"g29","y":"g10"}]},{"c":"L","pts":[{"x":"g29","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g27"}]},{"c":"L","pts":[{"x":"g30","y":"g10"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonInformation":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1 32"},{"name":"g17","fmla":"*/ g13 5 16"},{"name":"g18","fmla":"*/ g13 3 8"},{"name":"g19","fmla":"*/ g13 13 32"},{"name":"g20","fmla":"*/ g13 19 32"},{"name":"g22","fmla":"*/ g13 11 16"},{"name":"g23","fmla":"*/ g13 13 16"},{"name":"g24","fmla":"*/ g13 7 8"},{"name":"g25","fmla":"+- g9 g14 0"},{"name":"g28","fmla":"+- g9 g17 0"},{"name":"g29","fmla":"+- g9 g18 0"},{"name":"g30","fmla":"+- g9 g23 0"},{"name":"g31","fmla":"+- g9 g24 0"},{"name":"g32","fmla":"+- g11 g17 0"},{"name":"g34","fmla":"+- g11 g19 0"},{"name":"g35","fmla":"+- g11 g20 0"},{"name":"g37","fmla":"+- g11 g22 0"},{"name":"g38","fmla":"*/ g13 3 32"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"A","wR":"dx2","hR":"dx2","stAng":"3cd4","swAng":"21600000"},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"A","wR":"dx2","hR":"dx2","stAng":"3cd4","swAng":"21600000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g25"}]},{"c":"A","wR":"g38","hR":"g38","stAng":"3cd4","swAng":"21600000"},{"c":"M","pts":[{"x":"g32","y":"g28"}]},{"c":"L","pts":[{"x":"g32","y":"g29"}]},{"c":"L","pts":[{"x":"g34","y":"g29"}]},{"c":"L","pts":[{"x":"g34","y":"g30"}]},{"c":"L","pts":[{"x":"g32","y":"g30"}]},{"c":"L","pts":[{"x":"g32","y":"g31"}]},{"c":"L","pts":[{"x":"g37","y":"g31"}]},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g35","y":"g30"}]},{"c":"L","pts":[{"x":"g35","y":"g28"}]},{"c":"Z"}]},{"fill":"lighten","stroke":"false","cmds":[{"c":"M","pts":[{"x":"hc","y":"g25"}]},{"c":"A","wR":"g38","hR":"g38","stAng":"3cd4","swAng":"21600000"},{"c":"M","pts":[{"x":"g32","y":"g28"}]},{"c":"L","pts":[{"x":"g35","y":"g28"}]},{"c":"L","pts":[{"x":"g35","y":"g30"}]},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g37","y":"g31"}]},{"c":"L","pts":[{"x":"g32","y":"g31"}]},{"c":"L","pts":[{"x":"g32","y":"g30"}]},{"c":"L","pts":[{"x":"g34","y":"g30"}]},{"c":"L","pts":[{"x":"g34","y":"g29"}]},{"c":"L","pts":[{"x":"g32","y":"g29"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"hc","y":"g9"}]},{"c":"A","wR":"dx2","hR":"dx2","stAng":"3cd4","swAng":"21600000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"g25"}]},{"c":"A","wR":"g38","hR":"g38","stAng":"3cd4","swAng":"21600000"},{"c":"M","pts":[{"x":"g32","y":"g28"}]},{"c":"L","pts":[{"x":"g35","y":"g28"}]},{"c":"L","pts":[{"x":"g35","y":"g30"}]},{"c":"L","pts":[{"x":"g37","y":"g30"}]},{"c":"L","pts":[{"x":"g37","y":"g31"}]},{"c":"L","pts":[{"x":"g32","y":"g31"}]},{"c":"L","pts":[{"x":"g32","y":"g30"}]},{"c":"L","pts":[{"x":"g34","y":"g30"}]},{"c":"L","pts":[{"x":"g34","y":"g29"}]},{"c":"L","pts":[{"x":"g32","y":"g29"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonMovie":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1455 21600"},{"name":"g15","fmla":"*/ g13 1905 21600"},{"name":"g16","fmla":"*/ g13 2325 21600"},{"name":"g17","fmla":"*/ g13 16155 21600"},{"name":"g18","fmla":"*/ g13 17010 21600"},{"name":"g19","fmla":"*/ g13 19335 21600"},{"name":"g20","fmla":"*/ g13 19725 21600"},{"name":"g21","fmla":"*/ g13 20595 21600"},{"name":"g22","fmla":"*/ g13 5280 21600"},{"name":"g23","fmla":"*/ g13 5730 21600"},{"name":"g24","fmla":"*/ g13 6630 21600"},{"name":"g25","fmla":"*/ g13 7492 21600"},{"name":"g26","fmla":"*/ g13 9067 21600"},{"name":"g27","fmla":"*/ g13 9555 21600"},{"name":"g28","fmla":"*/ g13 13342 21600"},{"name":"g29","fmla":"*/ g13 14580 21600"},{"name":"g30","fmla":"*/ g13 15592 21600"},{"name":"g31","fmla":"+- g11 g14 0"},{"name":"g32","fmla":"+- g11 g15 0"},{"name":"g33","fmla":"+- g11 g16 0"},{"name":"g34","fmla":"+- g11 g17 0"},{"name":"g35","fmla":"+- g11 g18 0"},{"name":"g36","fmla":"+- g11 g19 0"},{"name":"g37","fmla":"+- g11 g20 0"},{"name":"g38","fmla":"+- g11 g21 0"},{"name":"g39","fmla":"+- g9 g22 0"},{"name":"g40","fmla":"+- g9 g23 0"},{"name":"g41","fmla":"+- g9 g24 0"},{"name":"g42","fmla":"+- g9 g25 0"},{"name":"g43","fmla":"+- g9 g26 0"},{"name":"g44","fmla":"+- g9 g27 0"},{"name":"g45","fmla":"+- g9 g28 0"},{"name":"g46","fmla":"+- g9 g29 0"},{"name":"g47","fmla":"+- g9 g30 0"},{"name":"g48","fmla":"+- g9 g31 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g11","y":"g39"}]},{"c":"L","pts":[{"x":"g11","y":"g44"}]},{"c":"L","pts":[{"x":"g31","y":"g44"}]},{"c":"L","pts":[{"x":"g32","y":"g43"}]},{"c":"L","pts":[{"x":"g33","y":"g43"}]},{"c":"L","pts":[{"x":"g33","y":"g47"}]},{"c":"L","pts":[{"x":"g35","y":"g47"}]},{"c":"L","pts":[{"x":"g35","y":"g45"}]},{"c":"L","pts":[{"x":"g36","y":"g45"}]},{"c":"L","pts":[{"x":"g38","y":"g46"}]},{"c":"L","pts":[{"x":"g12","y":"g46"}]},{"c":"L","pts":[{"x":"g12","y":"g41"}]},{"c":"L","pts":[{"x":"g38","y":"g41"}]},{"c":"L","pts":[{"x":"g37","y":"g42"}]},{"c":"L","pts":[{"x":"g35","y":"g42"}]},{"c":"L","pts":[{"x":"g35","y":"g41"}]},{"c":"L","pts":[{"x":"g34","y":"g40"}]},{"c":"L","pts":[{"x":"g32","y":"g40"}]},{"c":"L","pts":[{"x":"g31","y":"g39"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g11","y":"g39"}]},{"c":"L","pts":[{"x":"g11","y":"g44"}]},{"c":"L","pts":[{"x":"g31","y":"g44"}]},{"c":"L","pts":[{"x":"g32","y":"g43"}]},{"c":"L","pts":[{"x":"g33","y":"g43"}]},{"c":"L","pts":[{"x":"g33","y":"g47"}]},{"c":"L","pts":[{"x":"g35","y":"g47"}]},{"c":"L","pts":[{"x":"g35","y":"g45"}]},{"c":"L","pts":[{"x":"g36","y":"g45"}]},{"c":"L","pts":[{"x":"g38","y":"g46"}]},{"c":"L","pts":[{"x":"g12","y":"g46"}]},{"c":"L","pts":[{"x":"g12","y":"g41"}]},{"c":"L","pts":[{"x":"g38","y":"g41"}]},{"c":"L","pts":[{"x":"g37","y":"g42"}]},{"c":"L","pts":[{"x":"g35","y":"g42"}]},{"c":"L","pts":[{"x":"g35","y":"g41"}]},{"c":"L","pts":[{"x":"g34","y":"g40"}]},{"c":"L","pts":[{"x":"g32","y":"g40"}]},{"c":"L","pts":[{"x":"g31","y":"g39"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g11","y":"g39"}]},{"c":"L","pts":[{"x":"g31","y":"g39"}]},{"c":"L","pts":[{"x":"g32","y":"g40"}]},{"c":"L","pts":[{"x":"g34","y":"g40"}]},{"c":"L","pts":[{"x":"g35","y":"g41"}]},{"c":"L","pts":[{"x":"g35","y":"g42"}]},{"c":"L","pts":[{"x":"g37","y":"g42"}]},{"c":"L","pts":[{"x":"g38","y":"g41"}]},{"c":"L","pts":[{"x":"g12","y":"g41"}]},{"c":"L","pts":[{"x":"g12","y":"g46"}]},{"c":"L","pts":[{"x":"g38","y":"g46"}]},{"c":"L","pts":[{"x":"g36","y":"g45"}]},{"c":"L","pts":[{"x":"g35","y":"g45"}]},{"c":"L","pts":[{"x":"g35","y":"g47"}]},{"c":"L","pts":[{"x":"g33","y":"g47"}]},{"c":"L","pts":[{"x":"g33","y":"g43"}]},{"c":"L","pts":[{"x":"g32","y":"g43"}]},{"c":"L","pts":[{"x":"g31","y":"g44"}]},{"c":"L","pts":[{"x":"g11","y":"g44"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonReturn":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 7 8"},{"name":"g15","fmla":"*/ g13 3 4"},{"name":"g16","fmla":"*/ g13 5 8"},{"name":"g17","fmla":"*/ g13 3 8"},{"name":"g18","fmla":"*/ g13 1 4"},{"name":"g19","fmla":"+- g9 g15 0"},{"name":"g20","fmla":"+- g9 g16 0"},{"name":"g21","fmla":"+- g9 g18 0"},{"name":"g22","fmla":"+- g11 g14 0"},{"name":"g23","fmla":"+- g11 g15 0"},{"name":"g24","fmla":"+- g11 g16 0"},{"name":"g25","fmla":"+- g11 g17 0"},{"name":"g26","fmla":"+- g11 g18 0"},{"name":"g27","fmla":"*/ g13 1 8"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g12","y":"g21"}]},{"c":"L","pts":[{"x":"g23","y":"g9"}]},{"c":"L","pts":[{"x":"hc","y":"g21"}]},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"L","pts":[{"x":"g24","y":"g20"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"g25","y":"g19"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"g26","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g20"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"cd2","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"g10"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g22","y":"g21"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g12","y":"g21"}]},{"c":"L","pts":[{"x":"g23","y":"g9"}]},{"c":"L","pts":[{"x":"hc","y":"g21"}]},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"L","pts":[{"x":"g24","y":"g20"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"g25","y":"g19"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"g26","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g20"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"cd2","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"g10"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g22","y":"g21"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g12","y":"g21"}]},{"c":"L","pts":[{"x":"g22","y":"g21"}]},{"c":"L","pts":[{"x":"g22","y":"g20"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"g25","y":"g10"}]},{"c":"A","wR":"g17","hR":"g17","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g26","y":"g21"}]},{"c":"L","pts":[{"x":"g26","y":"g20"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"cd2","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"g19"}]},{"c":"A","wR":"g27","hR":"g27","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"L","pts":[{"x":"hc","y":"g21"}]},{"c":"L","pts":[{"x":"g23","y":"g9"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"actionButtonSound":{"gd":[{"name":"dx2","fmla":"*/ ss 3 8"},{"name":"g9","fmla":"+- vc 0 dx2"},{"name":"g10","fmla":"+- vc dx2 0"},{"name":"g11","fmla":"+- hc 0 dx2"},{"name":"g12","fmla":"+- hc dx2 0"},{"name":"g13","fmla":"*/ ss 3 4"},{"name":"g14","fmla":"*/ g13 1 8"},{"name":"g15","fmla":"*/ g13 5 16"},{"name":"g16","fmla":"*/ g13 5 8"},{"name":"g17","fmla":"*/ g13 11 16"},{"name":"g18","fmla":"*/ g13 3 4"},{"name":"g19","fmla":"*/ g13 7 8"},{"name":"g20","fmla":"+- g9 g14 0"},{"name":"g21","fmla":"+- g9 g15 0"},{"name":"g22","fmla":"+- g9 g17 0"},{"name":"g23","fmla":"+- g9 g19 0"},{"name":"g24","fmla":"+- g11 g15 0"},{"name":"g25","fmla":"+- g11 g16 0"},{"name":"g26","fmla":"+- g11 g18 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g22"}]},{"c":"L","pts":[{"x":"g24","y":"g22"}]},{"c":"L","pts":[{"x":"g25","y":"g10"}]},{"c":"L","pts":[{"x":"g25","y":"g9"}]},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g11","y":"g22"}]},{"c":"L","pts":[{"x":"g24","y":"g22"}]},{"c":"L","pts":[{"x":"g25","y":"g10"}]},{"c":"L","pts":[{"x":"g25","y":"g9"}]},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"g11","y":"g21"}]},{"c":"L","pts":[{"x":"g24","y":"g21"}]},{"c":"L","pts":[{"x":"g25","y":"g9"}]},{"c":"L","pts":[{"x":"g25","y":"g10"}]},{"c":"L","pts":[{"x":"g24","y":"g22"}]},{"c":"L","pts":[{"x":"g11","y":"g22"}]},{"c":"Z"},{"c":"M","pts":[{"x":"g26","y":"g21"}]},{"c":"L","pts":[{"x":"g12","y":"g20"}]},{"c":"M","pts":[{"x":"g26","y":"vc"}]},{"c":"L","pts":[{"x":"g12","y":"vc"}]},{"c":"M","pts":[{"x":"g26","y":"g22"}]},{"c":"L","pts":[{"x":"g12","y":"g23"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"arc":{"av":[{"name":"adj1","fmla":"val 16200000"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"stAng","fmla":"pin 0 adj1 21599999"},{"name":"enAng","fmla":"pin 0 adj2 21599999"},{"name":"sw11","fmla":"+- enAng 0 stAng"},{"name":"sw12","fmla":"+- sw11 21600000 0"},{"name":"swAng","fmla":"?: sw11 sw11 sw12"},{"name":"wt1","fmla":"sin wd2 stAng"},{"name":"ht1","fmla":"cos hd2 stAng"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"wt2","fmla":"sin wd2 enAng"},{"name":"ht2","fmla":"cos hd2 enAng"},{"name":"dx2","fmla":"cat2 wd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 hd2 ht2 wt2"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"sw0","fmla":"+- 21600000 0 stAng"},{"name":"da1","fmla":"+- swAng 0 sw0"},{"name":"g1","fmla":"max x1 x2"},{"name":"ir","fmla":"?: da1 r g1"},{"name":"sw1","fmla":"+- cd4 0 stAng"},{"name":"sw2","fmla":"+- 27000000 0 stAng"},{"name":"sw3","fmla":"?: sw1 sw1 sw2"},{"name":"da2","fmla":"+- swAng 0 sw3"},{"name":"g5","fmla":"max y1 y2"},{"name":"ib","fmla":"?: da2 b g5"},{"name":"sw4","fmla":"+- cd2 0 stAng"},{"name":"sw5","fmla":"+- 32400000 0 stAng"},{"name":"sw6","fmla":"?: sw4 sw4 sw5"},{"name":"da3","fmla":"+- swAng 0 sw6"},{"name":"g9","fmla":"min x1 x2"},{"name":"il","fmla":"?: da3 l g9"},{"name":"sw7","fmla":"+- 3cd4 0 stAng"},{"name":"sw8","fmla":"+- 37800000 0 stAng"},{"name":"sw9","fmla":"?: sw7 sw7 sw8"},{"name":"da4","fmla":"+- swAng 0 sw9"},{"name":"g13","fmla":"min y1 y2"},{"name":"it","fmla":"?: da4 t g13"},{"name":"cang1","fmla":"+- stAng 0 cd4"},{"name":"cang2","fmla":"+- enAng cd4 0"},{"name":"cang3","fmla":"+/ cang1 cang2 2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"},{"c":"L","pts":[{"x":"hc","y":"vc"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"}]}]},"bentArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 43750"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"a3","fmla":"pin 0 adj3 50000"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw2","fmla":"*/ ss a2 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"dh2","fmla":"+- aw2 0 th2"},{"name":"ah","fmla":"*/ ss a3 100000"},{"name":"bw","fmla":"+- r 0 ah"},{"name":"bh","fmla":"+- b 0 dh2"},{"name":"bs","fmla":"min bw bh"},{"name":"maxAdj4","fmla":"*/ 100000 bs ss"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"bd","fmla":"*/ ss a4 100000"},{"name":"bd3","fmla":"+- bd 0 th"},{"name":"bd2","fmla":"max bd3 0"},{"name":"x3","fmla":"+- th bd2 0"},{"name":"x4","fmla":"+- r 0 ah"},{"name":"y3","fmla":"+- dh2 th 0"},{"name":"y4","fmla":"+- y3 dh2 0"},{"name":"y5","fmla":"+- dh2 bd 0"},{"name":"y6","fmla":"+- y3 bd2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"y5"}]},{"c":"A","wR":"bd","hR":"bd","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x4","y":"dh2"}]},{"c":"L","pts":[{"x":"x4","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"aw2"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"A","wR":"bd2","hR":"bd2","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"th","y":"b"}]},{"c":"Z"}]}]},"bentConnector2":{"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"bentConnector3":{"av":[{"name":"adj1","fmla":"val 50000"}],"gd":[{"name":"x1","fmla":"*/ w adj1 100000"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"bentConnector4":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"x1","fmla":"*/ w adj1 100000"},{"name":"x2","fmla":"+/ x1 r 2"},{"name":"y2","fmla":"*/ h adj2 100000"},{"name":"y1","fmla":"+/ t y2 2"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"bentConnector5":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 50000"}],"gd":[{"name":"x1","fmla":"*/ w adj1 100000"},{"name":"x3","fmla":"*/ w adj3 100000"},{"name":"x2","fmla":"+/ x1 x3 2"},{"name":"y2","fmla":"*/ h adj2 100000"},{"name":"y1","fmla":"+/ t y2 2"},{"name":"y3","fmla":"+/ b y2 2"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"bentUpArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"a3","fmla":"pin 0 adj3 50000"},{"name":"y1","fmla":"*/ ss a3 100000"},{"name":"dx1","fmla":"*/ ss a2 50000"},{"name":"x1","fmla":"+- r 0 dx1"},{"name":"dx3","fmla":"*/ ss a2 100000"},{"name":"x3","fmla":"+- r 0 dx3"},{"name":"dx2","fmla":"*/ ss a1 200000"},{"name":"x2","fmla":"+- x3 0 dx2"},{"name":"x4","fmla":"+- x3 dx2 0"},{"name":"dy2","fmla":"*/ ss a1 100000"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"x0","fmla":"*/ x4 1 2"},{"name":"y3","fmla":"+/ y2 b 2"},{"name":"y15","fmla":"+/ y1 b 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"bevel":{"av":[{"name":"adj","fmla":"val 12500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"x1","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"}]},{"fill":"lightenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]},{"fill":"lighten","stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"darken","stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x1","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"M","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]}]}]},"blockArc":{"av":[{"name":"adj1","fmla":"val 10800000"},{"name":"adj2","fmla":"val 0"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"stAng","fmla":"pin 0 adj1 21599999"},{"name":"istAng","fmla":"pin 0 adj2 21599999"},{"name":"a3","fmla":"pin 0 adj3 50000"},{"name":"sw11","fmla":"+- istAng 0 stAng"},{"name":"sw12","fmla":"+- sw11 21600000 0"},{"name":"swAng","fmla":"?: sw11 sw11 sw12"},{"name":"iswAng","fmla":"+- 0 0 swAng"},{"name":"wt1","fmla":"sin wd2 stAng"},{"name":"ht1","fmla":"cos hd2 stAng"},{"name":"wt3","fmla":"sin wd2 istAng"},{"name":"ht3","fmla":"cos hd2 istAng"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"dx3","fmla":"cat2 wd2 ht3 wt3"},{"name":"dy3","fmla":"sat2 hd2 ht3 wt3"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"x3","fmla":"+- hc dx3 0"},{"name":"y3","fmla":"+- vc dy3 0"},{"name":"dr","fmla":"*/ ss a3 100000"},{"name":"iwd2","fmla":"+- wd2 0 dr"},{"name":"ihd2","fmla":"+- hd2 0 dr"},{"name":"wt2","fmla":"sin iwd2 istAng"},{"name":"ht2","fmla":"cos ihd2 istAng"},{"name":"wt4","fmla":"sin iwd2 stAng"},{"name":"ht4","fmla":"cos ihd2 stAng"},{"name":"dx2","fmla":"cat2 iwd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 ihd2 ht2 wt2"},{"name":"dx4","fmla":"cat2 iwd2 ht4 wt4"},{"name":"dy4","fmla":"sat2 ihd2 ht4 wt4"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"x4","fmla":"+- hc dx4 0"},{"name":"y4","fmla":"+- vc dy4 0"},{"name":"sw0","fmla":"+- 21600000 0 stAng"},{"name":"da1","fmla":"+- swAng 0 sw0"},{"name":"g1","fmla":"max x1 x2"},{"name":"g2","fmla":"max x3 x4"},{"name":"g3","fmla":"max g1 g2"},{"name":"ir","fmla":"?: da1 r g3"},{"name":"sw1","fmla":"+- cd4 0 stAng"},{"name":"sw2","fmla":"+- 27000000 0 stAng"},{"name":"sw3","fmla":"?: sw1 sw1 sw2"},{"name":"da2","fmla":"+- swAng 0 sw3"},{"name":"g5","fmla":"max y1 y2"},{"name":"g6","fmla":"max y3 y4"},{"name":"g7","fmla":"max g5 g6"},{"name":"ib","fmla":"?: da2 b g7"},{"name":"sw4","fmla":"+- cd2 0 stAng"},{"name":"sw5","fmla":"+- 32400000 0 stAng"},{"name":"sw6","fmla":"?: sw4 sw4 sw5"},{"name":"da3","fmla":"+- swAng 0 sw6"},{"name":"g9","fmla":"min x1 x2"},{"name":"g10","fmla":"min x3 x4"},{"name":"g11","fmla":"min g9 g10"},{"name":"il","fmla":"?: da3 l g11"},{"name":"sw7","fmla":"+- 3cd4 0 stAng"},{"name":"sw8","fmla":"+- 37800000 0 stAng"},{"name":"sw9","fmla":"?: sw7 sw7 sw8"},{"name":"da4","fmla":"+- swAng 0 sw9"},{"name":"g13","fmla":"min y1 y2"},{"name":"g14","fmla":"min y3 y4"},{"name":"g15","fmla":"min g13 g14"},{"name":"it","fmla":"?: da4 t g15"},{"name":"x5","fmla":"+/ x1 x4 2"},{"name":"y5","fmla":"+/ y1 y4 2"},{"name":"x6","fmla":"+/ x3 x2 2"},{"name":"y6","fmla":"+/ y3 y2 2"},{"name":"cang1","fmla":"+- stAng 0 cd4"},{"name":"cang2","fmla":"+- istAng cd4 0"},{"name":"cang3","fmla":"+/ cang1 cang2 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"istAng","swAng":"iswAng"},{"c":"Z"}]}]},"borderCallout1":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 112500"},{"name":"adj4","fmla":"val -38333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]}]}]},"borderCallout2":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 112500"},{"name":"adj6","fmla":"val -46667"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]}]}]},"borderCallout3":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 100000"},{"name":"adj6","fmla":"val -16667"},{"name":"adj7","fmla":"val 112963"},{"name":"adj8","fmla":"val -8333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"},{"name":"y4","fmla":"*/ h adj7 100000"},{"name":"x4","fmla":"*/ w adj8 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]}]}]},"bracePair":{"av":[{"name":"adj","fmla":"val 8333"}],"gd":[{"name":"a","fmla":"pin 0 adj 25000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"*/ ss a 50000"},{"name":"x3","fmla":"+- r 0 x2"},{"name":"x4","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- vc 0 x1"},{"name":"y3","fmla":"+- vc x1 0"},{"name":"y4","fmla":"+- b 0 x1"},{"name":"it","fmla":"*/ x1 29289 100000"},{"name":"il","fmla":"+- x1 it 0"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 it"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"x2","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"-5400000"},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"-5400000"},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x2","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"-5400000"},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"M","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"-5400000"},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"}]}]},"bracketPair":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"},{"name":"il","fmla":"*/ x1 29289 100000"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"M","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"}]}]},"callout1":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 112500"},{"name":"adj4","fmla":"val -38333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]}]}]},"callout2":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 112500"},{"name":"adj6","fmla":"val -46667"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]}]}]},"callout3":{"av":[{"name":"adj1","fmla":"val 18750"},{"name":"adj2","fmla":"val -8333"},{"name":"adj3","fmla":"val 18750"},{"name":"adj4","fmla":"val -16667"},{"name":"adj5","fmla":"val 100000"},{"name":"adj6","fmla":"val -16667"},{"name":"adj7","fmla":"val 112963"},{"name":"adj8","fmla":"val -8333"}],"gd":[{"name":"y1","fmla":"*/ h adj1 100000"},{"name":"x1","fmla":"*/ w adj2 100000"},{"name":"y2","fmla":"*/ h adj3 100000"},{"name":"x2","fmla":"*/ w adj4 100000"},{"name":"y3","fmla":"*/ h adj5 100000"},{"name":"x3","fmla":"*/ w adj6 100000"},{"name":"y4","fmla":"*/ h adj7 100000"},{"name":"x4","fmla":"*/ w adj8 100000"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]}]}]},"can":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 h ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"y1","fmla":"*/ ss a 200000"},{"name":"y2","fmla":"+- y1 y1 0"},{"name":"y3","fmla":"+- b 0 y1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"-10800000"},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd2"},{"c":"Z"}]},{"fill":"lighten","stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"cd2"},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd2"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"r","y":"y1"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd2"},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"cd2"},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd2"},{"c":"L","pts":[{"x":"l","y":"y1"}]}]}]},"chartPlus":{"paths":[{"w":10,"h":10,"fill":"none","cmds":[{"c":"M","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"10"}]},{"c":"M","pts":[{"x":"0","y":"5"}]},{"c":"L","pts":[{"x":"10","y":"5"}]}]},{"w":10,"h":10,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"0","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"0"}]},{"c":"Z"}]}]},"chartStar":{"paths":[{"w":10,"h":10,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"10","y":"10"}]},{"c":"M","pts":[{"x":"0","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"0"}]},{"c":"M","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"10"}]}]},{"w":10,"h":10,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"0","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"0"}]},{"c":"Z"}]}]},"chartX":{"paths":[{"w":10,"h":10,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"10","y":"10"}]},{"c":"M","pts":[{"x":"0","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"0"}]}]},{"w":10,"h":10,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"0","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"10"}]},{"c":"L","pts":[{"x":"10","y":"0"}]},{"c":"Z"}]}]},"chevron":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"maxAdj","fmla":"*/ 100000 w ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"x3","fmla":"*/ x2 1 2"},{"name":"dx","fmla":"+- x2 0 x1"},{"name":"il","fmla":"?: dx x1 l"},{"name":"ir","fmla":"?: dx x2 r"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"vc"}]},{"c":"Z"}]}]},"chord":{"av":[{"name":"adj1","fmla":"val 2700000"},{"name":"adj2","fmla":"val 16200000"}],"gd":[{"name":"stAng","fmla":"pin 0 adj1 21599999"},{"name":"enAng","fmla":"pin 0 adj2 21599999"},{"name":"sw1","fmla":"+- enAng 0 stAng"},{"name":"sw2","fmla":"+- sw1 21600000 0"},{"name":"swAng","fmla":"?: sw1 sw1 sw2"},{"name":"wt1","fmla":"sin wd2 stAng"},{"name":"ht1","fmla":"cos hd2 stAng"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"wt2","fmla":"sin wd2 enAng"},{"name":"ht2","fmla":"cos hd2 enAng"},{"name":"dx2","fmla":"cat2 wd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 hd2 ht2 wt2"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"x3","fmla":"+/ x1 x2 2"},{"name":"y3","fmla":"+/ y1 y2 2"},{"name":"midAng0","fmla":"*/ swAng 1 2"},{"name":"midAng","fmla":"+- stAng midAng0 cd2"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"},{"c":"Z"}]}]},"circularArrow":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val 1142319"},{"name":"adj3","fmla":"val 20457681"},{"name":"adj4","fmla":"val 10800000"},{"name":"adj5","fmla":"val 12500"}],"gd":[{"name":"a5","fmla":"pin 0 adj5 25000"},{"name":"maxAdj1","fmla":"*/ a5 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"enAng","fmla":"pin 1 adj3 21599999"},{"name":"stAng","fmla":"pin 0 adj4 21599999"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"thh","fmla":"*/ ss a5 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"rw1","fmla":"+- wd2 th2 thh"},{"name":"rh1","fmla":"+- hd2 th2 thh"},{"name":"rw2","fmla":"+- rw1 0 th"},{"name":"rh2","fmla":"+- rh1 0 th"},{"name":"rw3","fmla":"+- rw2 th2 0"},{"name":"rh3","fmla":"+- rh2 th2 0"},{"name":"wtH","fmla":"sin rw3 enAng"},{"name":"htH","fmla":"cos rh3 enAng"},{"name":"dxH","fmla":"cat2 rw3 htH wtH"},{"name":"dyH","fmla":"sat2 rh3 htH wtH"},{"name":"xH","fmla":"+- hc dxH 0"},{"name":"yH","fmla":"+- vc dyH 0"},{"name":"rI","fmla":"min rw2 rh2"},{"name":"u1","fmla":"*/ dxH dxH 1"},{"name":"u2","fmla":"*/ dyH dyH 1"},{"name":"u3","fmla":"*/ rI rI 1"},{"name":"u4","fmla":"+- u1 0 u3"},{"name":"u5","fmla":"+- u2 0 u3"},{"name":"u6","fmla":"*/ u4 u5 u1"},{"name":"u7","fmla":"*/ u6 1 u2"},{"name":"u8","fmla":"+- 1 0 u7"},{"name":"u9","fmla":"sqrt u8"},{"name":"u10","fmla":"*/ u4 1 dxH"},{"name":"u11","fmla":"*/ u10 1 dyH"},{"name":"u12","fmla":"+/ 1 u9 u11"},{"name":"u13","fmla":"at2 1 u12"},{"name":"u14","fmla":"+- u13 21600000 0"},{"name":"u15","fmla":"?: u13 u13 u14"},{"name":"u16","fmla":"+- u15 0 enAng"},{"name":"u17","fmla":"+- u16 21600000 0"},{"name":"u18","fmla":"?: u16 u16 u17"},{"name":"u19","fmla":"+- u18 0 cd2"},{"name":"u20","fmla":"+- u18 0 21600000"},{"name":"u21","fmla":"?: u19 u20 u18"},{"name":"maxAng","fmla":"abs u21"},{"name":"aAng","fmla":"pin 0 adj2 maxAng"},{"name":"ptAng","fmla":"+- enAng aAng 0"},{"name":"wtA","fmla":"sin rw3 ptAng"},{"name":"htA","fmla":"cos rh3 ptAng"},{"name":"dxA","fmla":"cat2 rw3 htA wtA"},{"name":"dyA","fmla":"sat2 rh3 htA wtA"},{"name":"xA","fmla":"+- hc dxA 0"},{"name":"yA","fmla":"+- vc dyA 0"},{"name":"wtE","fmla":"sin rw1 stAng"},{"name":"htE","fmla":"cos rh1 stAng"},{"name":"dxE","fmla":"cat2 rw1 htE wtE"},{"name":"dyE","fmla":"sat2 rh1 htE wtE"},{"name":"xE","fmla":"+- hc dxE 0"},{"name":"yE","fmla":"+- vc dyE 0"},{"name":"dxG","fmla":"cos thh ptAng"},{"name":"dyG","fmla":"sin thh ptAng"},{"name":"xG","fmla":"+- xH dxG 0"},{"name":"yG","fmla":"+- yH dyG 0"},{"name":"dxB","fmla":"cos thh ptAng"},{"name":"dyB","fmla":"sin thh ptAng"},{"name":"xB","fmla":"+- xH 0 dxB 0"},{"name":"yB","fmla":"+- yH 0 dyB 0"},{"name":"sx1","fmla":"+- xB 0 hc"},{"name":"sy1","fmla":"+- yB 0 vc"},{"name":"sx2","fmla":"+- xG 0 hc"},{"name":"sy2","fmla":"+- yG 0 vc"},{"name":"rO","fmla":"min rw1 rh1"},{"name":"x1O","fmla":"*/ sx1 rO rw1"},{"name":"y1O","fmla":"*/ sy1 rO rh1"},{"name":"x2O","fmla":"*/ sx2 rO rw1"},{"name":"y2O","fmla":"*/ sy2 rO rh1"},{"name":"dxO","fmla":"+- x2O 0 x1O"},{"name":"dyO","fmla":"+- y2O 0 y1O"},{"name":"dO","fmla":"mod dxO dyO 0"},{"name":"q1","fmla":"*/ x1O y2O 1"},{"name":"q2","fmla":"*/ x2O y1O 1"},{"name":"DO","fmla":"+- q1 0 q2"},{"name":"q3","fmla":"*/ rO rO 1"},{"name":"q4","fmla":"*/ dO dO 1"},{"name":"q5","fmla":"*/ q3 q4 1"},{"name":"q6","fmla":"*/ DO DO 1"},{"name":"q7","fmla":"+- q5 0 q6"},{"name":"q8","fmla":"max q7 0"},{"name":"sdelO","fmla":"sqrt q8"},{"name":"ndyO","fmla":"*/ dyO -1 1"},{"name":"sdyO","fmla":"?: ndyO -1 1"},{"name":"q9","fmla":"*/ sdyO dxO 1"},{"name":"q10","fmla":"*/ q9 sdelO 1"},{"name":"q11","fmla":"*/ DO dyO 1"},{"name":"dxF1","fmla":"+/ q11 q10 q4"},{"name":"q12","fmla":"+- q11 0 q10"},{"name":"dxF2","fmla":"*/ q12 1 q4"},{"name":"adyO","fmla":"abs dyO"},{"name":"q13","fmla":"*/ adyO sdelO 1"},{"name":"q14","fmla":"*/ DO dxO -1"},{"name":"dyF1","fmla":"+/ q14 q13 q4"},{"name":"q15","fmla":"+- q14 0 q13"},{"name":"dyF2","fmla":"*/ q15 1 q4"},{"name":"q16","fmla":"+- x2O 0 dxF1"},{"name":"q17","fmla":"+- x2O 0 dxF2"},{"name":"q18","fmla":"+- y2O 0 dyF1"},{"name":"q19","fmla":"+- y2O 0 dyF2"},{"name":"q20","fmla":"mod q16 q18 0"},{"name":"q21","fmla":"mod q17 q19 0"},{"name":"q22","fmla":"+- q21 0 q20"},{"name":"dxF","fmla":"?: q22 dxF1 dxF2"},{"name":"dyF","fmla":"?: q22 dyF1 dyF2"},{"name":"sdxF","fmla":"*/ dxF rw1 rO"},{"name":"sdyF","fmla":"*/ dyF rh1 rO"},{"name":"xF","fmla":"+- hc sdxF 0"},{"name":"yF","fmla":"+- vc sdyF 0"},{"name":"x1I","fmla":"*/ sx1 rI rw2"},{"name":"y1I","fmla":"*/ sy1 rI rh2"},{"name":"x2I","fmla":"*/ sx2 rI rw2"},{"name":"y2I","fmla":"*/ sy2 rI rh2"},{"name":"dxI","fmla":"+- x2I 0 x1I"},{"name":"dyI","fmla":"+- y2I 0 y1I"},{"name":"dI","fmla":"mod dxI dyI 0"},{"name":"v1","fmla":"*/ x1I y2I 1"},{"name":"v2","fmla":"*/ x2I y1I 1"},{"name":"DI","fmla":"+- v1 0 v2"},{"name":"v3","fmla":"*/ rI rI 1"},{"name":"v4","fmla":"*/ dI dI 1"},{"name":"v5","fmla":"*/ v3 v4 1"},{"name":"v6","fmla":"*/ DI DI 1"},{"name":"v7","fmla":"+- v5 0 v6"},{"name":"v8","fmla":"max v7 0"},{"name":"sdelI","fmla":"sqrt v8"},{"name":"v9","fmla":"*/ sdyO dxI 1"},{"name":"v10","fmla":"*/ v9 sdelI 1"},{"name":"v11","fmla":"*/ DI dyI 1"},{"name":"dxC1","fmla":"+/ v11 v10 v4"},{"name":"v12","fmla":"+- v11 0 v10"},{"name":"dxC2","fmla":"*/ v12 1 v4"},{"name":"adyI","fmla":"abs dyI"},{"name":"v13","fmla":"*/ adyI sdelI 1"},{"name":"v14","fmla":"*/ DI dxI -1"},{"name":"dyC1","fmla":"+/ v14 v13 v4"},{"name":"v15","fmla":"+- v14 0 v13"},{"name":"dyC2","fmla":"*/ v15 1 v4"},{"name":"v16","fmla":"+- x1I 0 dxC1"},{"name":"v17","fmla":"+- x1I 0 dxC2"},{"name":"v18","fmla":"+- y1I 0 dyC1"},{"name":"v19","fmla":"+- y1I 0 dyC2"},{"name":"v20","fmla":"mod v16 v18 0"},{"name":"v21","fmla":"mod v17 v19 0"},{"name":"v22","fmla":"+- v21 0 v20"},{"name":"dxC","fmla":"?: v22 dxC1 dxC2"},{"name":"dyC","fmla":"?: v22 dyC1 dyC2"},{"name":"sdxC","fmla":"*/ dxC rw2 rI"},{"name":"sdyC","fmla":"*/ dyC rh2 rI"},{"name":"xC","fmla":"+- hc sdxC 0"},{"name":"yC","fmla":"+- vc sdyC 0"},{"name":"ist0","fmla":"at2 sdxC sdyC"},{"name":"ist1","fmla":"+- ist0 21600000 0"},{"name":"istAng","fmla":"?: ist0 ist0 ist1"},{"name":"isw1","fmla":"+- stAng 0 istAng"},{"name":"isw2","fmla":"+- isw1 0 21600000"},{"name":"iswAng","fmla":"?: isw1 isw2 isw1"},{"name":"p1","fmla":"+- xF 0 xC"},{"name":"p2","fmla":"+- yF 0 yC"},{"name":"p3","fmla":"mod p1 p2 0"},{"name":"p4","fmla":"*/ p3 1 2"},{"name":"p5","fmla":"+- p4 0 thh"},{"name":"xGp","fmla":"?: p5 xF xG"},{"name":"yGp","fmla":"?: p5 yF yG"},{"name":"xBp","fmla":"?: p5 xC xB"},{"name":"yBp","fmla":"?: p5 yC yB"},{"name":"en0","fmla":"at2 sdxF sdyF"},{"name":"en1","fmla":"+- en0 21600000 0"},{"name":"en2","fmla":"?: en0 en0 en1"},{"name":"sw0","fmla":"+- en2 0 stAng"},{"name":"sw1","fmla":"+- sw0 21600000 0"},{"name":"swAng","fmla":"?: sw0 sw0 sw1"},{"name":"wtI","fmla":"sin rw3 stAng"},{"name":"htI","fmla":"cos rh3 stAng"},{"name":"dxI","fmla":"cat2 rw3 htI wtI"},{"name":"dyI","fmla":"sat2 rh3 htI wtI"},{"name":"xI","fmla":"+- hc dxI 0"},{"name":"yI","fmla":"+- vc dyI 0"},{"name":"aI","fmla":"+- stAng 0 cd4"},{"name":"aA","fmla":"+- ptAng cd4 0"},{"name":"aB","fmla":"+- ptAng cd2 0"},{"name":"idx","fmla":"cos rw1 2700000"},{"name":"idy","fmla":"sin rh1 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xE","y":"yE"}]},{"c":"A","wR":"rw1","hR":"rh1","stAng":"stAng","swAng":"swAng"},{"c":"L","pts":[{"x":"xGp","y":"yGp"}]},{"c":"L","pts":[{"x":"xA","y":"yA"}]},{"c":"L","pts":[{"x":"xBp","y":"yBp"}]},{"c":"L","pts":[{"x":"xC","y":"yC"}]},{"c":"A","wR":"rw2","hR":"rh2","stAng":"istAng","swAng":"iswAng"},{"c":"Z"}]}]},"cloud":{"gd":[{"name":"il","fmla":"*/ w 2977 21600"},{"name":"it","fmla":"*/ h 3262 21600"},{"name":"ir","fmla":"*/ w 17087 21600"},{"name":"ib","fmla":"*/ h 17337 21600"},{"name":"g27","fmla":"*/ w 67 21600"},{"name":"g28","fmla":"*/ h 21577 21600"},{"name":"g29","fmla":"*/ w 21582 21600"},{"name":"g30","fmla":"*/ h 1235 21600"}],"paths":[{"w":43200,"h":43200,"cmds":[{"c":"M","pts":[{"x":"3900","y":"14370"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"-11429249","swAng":"7426832"},{"c":"A","wR":"5333","hR":"7267","stAng":"-8646143","swAng":"5396714"},{"c":"A","wR":"4365","hR":"5945","stAng":"-8748475","swAng":"5983381"},{"c":"A","wR":"4857","hR":"6595","stAng":"-7859164","swAng":"7034504"},{"c":"A","wR":"5333","hR":"7273","stAng":"-4722533","swAng":"6541615"},{"c":"A","wR":"6775","hR":"9220","stAng":"-2776035","swAng":"7816140"},{"c":"A","wR":"5785","hR":"7867","stAng":"37501","swAng":"6842000"},{"c":"A","wR":"6752","hR":"9215","stAng":"1347096","swAng":"6910353"},{"c":"A","wR":"7720","hR":"10543","stAng":"3974558","swAng":"4542661"},{"c":"A","wR":"4360","hR":"5918","stAng":"-16496525","swAng":"8804134"},{"c":"A","wR":"4345","hR":"5945","stAng":"-14809710","swAng":"9151131"},{"c":"Z"}]},{"w":43200,"h":43200,"fill":"none","cmds":[{"c":"M","pts":[{"x":"4693","y":"26177"}]},{"c":"A","wR":"4345","hR":"5945","stAng":"5204520","swAng":"1585770"},{"c":"M","pts":[{"x":"6928","y":"34899"}]},{"c":"A","wR":"4360","hR":"5918","stAng":"4416628","swAng":"686848"},{"c":"M","pts":[{"x":"16478","y":"39090"}]},{"c":"A","wR":"6752","hR":"9215","stAng":"8257449","swAng":"844866"},{"c":"M","pts":[{"x":"28827","y":"34751"}]},{"c":"A","wR":"6752","hR":"9215","stAng":"387196","swAng":"959901"},{"c":"M","pts":[{"x":"34129","y":"22954"}]},{"c":"A","wR":"5785","hR":"7867","stAng":"-4217541","swAng":"4255042"},{"c":"M","pts":[{"x":"41798","y":"15354"}]},{"c":"A","wR":"5333","hR":"7273","stAng":"1819082","swAng":"1665090"},{"c":"M","pts":[{"x":"38324","y":"5426"}]},{"c":"A","wR":"4857","hR":"6595","stAng":"-824660","swAng":"891534"},{"c":"M","pts":[{"x":"29078","y":"3952"}]},{"c":"A","wR":"4857","hR":"6595","stAng":"-8950887","swAng":"1091722"},{"c":"M","pts":[{"x":"22141","y":"4720"}]},{"c":"A","wR":"4365","hR":"5945","stAng":"-9809656","swAng":"1061181"},{"c":"M","pts":[{"x":"14000","y":"5192"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"-4002417","swAng":"739161"},{"c":"M","pts":[{"x":"4127","y":"15789"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"9459261","swAng":"711490"}]}]},"cloudCallout":{"av":[{"name":"adj1","fmla":"val -20833"},{"name":"adj2","fmla":"val 62500"}],"gd":[{"name":"dxPos","fmla":"*/ w adj1 100000"},{"name":"dyPos","fmla":"*/ h adj2 100000"},{"name":"xPos","fmla":"+- hc dxPos 0"},{"name":"yPos","fmla":"+- vc dyPos 0"},{"name":"ht","fmla":"cat2 hd2 dxPos dyPos"},{"name":"wt","fmla":"sat2 wd2 dxPos dyPos"},{"name":"g2","fmla":"cat2 wd2 ht wt"},{"name":"g3","fmla":"sat2 hd2 ht wt"},{"name":"g4","fmla":"+- hc g2 0"},{"name":"g5","fmla":"+- vc g3 0"},{"name":"g6","fmla":"+- g4 0 xPos"},{"name":"g7","fmla":"+- g5 0 yPos"},{"name":"g8","fmla":"mod g6 g7 0"},{"name":"g9","fmla":"*/ ss 6600 21600"},{"name":"g10","fmla":"+- g8 0 g9"},{"name":"g11","fmla":"*/ g10 1 3"},{"name":"g12","fmla":"*/ ss 1800 21600"},{"name":"g13","fmla":"+- g11 g12 0"},{"name":"g14","fmla":"*/ g13 g6 g8"},{"name":"g15","fmla":"*/ g13 g7 g8"},{"name":"g16","fmla":"+- g14 xPos 0"},{"name":"g17","fmla":"+- g15 yPos 0"},{"name":"g18","fmla":"*/ ss 4800 21600"},{"name":"g19","fmla":"*/ g11 2 1"},{"name":"g20","fmla":"+- g18 g19 0"},{"name":"g21","fmla":"*/ g20 g6 g8"},{"name":"g22","fmla":"*/ g20 g7 g8"},{"name":"g23","fmla":"+- g21 xPos 0"},{"name":"g24","fmla":"+- g22 yPos 0"},{"name":"g25","fmla":"*/ ss 1200 21600"},{"name":"g26","fmla":"*/ ss 600 21600"},{"name":"x23","fmla":"+- xPos g26 0"},{"name":"x24","fmla":"+- g16 g25 0"},{"name":"x25","fmla":"+- g23 g12 0"},{"name":"il","fmla":"*/ w 2977 21600"},{"name":"it","fmla":"*/ h 3262 21600"},{"name":"ir","fmla":"*/ w 17087 21600"},{"name":"ib","fmla":"*/ h 17337 21600"},{"name":"g27","fmla":"*/ w 67 21600"},{"name":"g28","fmla":"*/ h 21577 21600"},{"name":"g29","fmla":"*/ w 21582 21600"},{"name":"g30","fmla":"*/ h 1235 21600"},{"name":"pang","fmla":"at2 dxPos dyPos"}],"paths":[{"w":43200,"h":43200,"cmds":[{"c":"M","pts":[{"x":"3900","y":"14370"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"-11429249","swAng":"7426832"},{"c":"A","wR":"5333","hR":"7267","stAng":"-8646143","swAng":"5396714"},{"c":"A","wR":"4365","hR":"5945","stAng":"-8748475","swAng":"5983381"},{"c":"A","wR":"4857","hR":"6595","stAng":"-7859164","swAng":"7034504"},{"c":"A","wR":"5333","hR":"7273","stAng":"-4722533","swAng":"6541615"},{"c":"A","wR":"6775","hR":"9220","stAng":"-2776035","swAng":"7816140"},{"c":"A","wR":"5785","hR":"7867","stAng":"37501","swAng":"6842000"},{"c":"A","wR":"6752","hR":"9215","stAng":"1347096","swAng":"6910353"},{"c":"A","wR":"7720","hR":"10543","stAng":"3974558","swAng":"4542661"},{"c":"A","wR":"4360","hR":"5918","stAng":"-16496525","swAng":"8804134"},{"c":"A","wR":"4345","hR":"5945","stAng":"-14809710","swAng":"9151131"},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x23","y":"yPos"}]},{"c":"A","wR":"g26","hR":"g26","stAng":"0","swAng":"21600000"},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x24","y":"g17"}]},{"c":"A","wR":"g25","hR":"g25","stAng":"0","swAng":"21600000"},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x25","y":"g24"}]},{"c":"A","wR":"g12","hR":"g12","stAng":"0","swAng":"21600000"},{"c":"Z"}]},{"w":43200,"h":43200,"fill":"none","cmds":[{"c":"M","pts":[{"x":"4693","y":"26177"}]},{"c":"A","wR":"4345","hR":"5945","stAng":"5204520","swAng":"1585770"},{"c":"M","pts":[{"x":"6928","y":"34899"}]},{"c":"A","wR":"4360","hR":"5918","stAng":"4416628","swAng":"686848"},{"c":"M","pts":[{"x":"16478","y":"39090"}]},{"c":"A","wR":"6752","hR":"9215","stAng":"8257449","swAng":"844866"},{"c":"M","pts":[{"x":"28827","y":"34751"}]},{"c":"A","wR":"6752","hR":"9215","stAng":"387196","swAng":"959901"},{"c":"M","pts":[{"x":"34129","y":"22954"}]},{"c":"A","wR":"5785","hR":"7867","stAng":"-4217541","swAng":"4255042"},{"c":"M","pts":[{"x":"41798","y":"15354"}]},{"c":"A","wR":"5333","hR":"7273","stAng":"1819082","swAng":"1665090"},{"c":"M","pts":[{"x":"38324","y":"5426"}]},{"c":"A","wR":"4857","hR":"6595","stAng":"-824660","swAng":"891534"},{"c":"M","pts":[{"x":"29078","y":"3952"}]},{"c":"A","wR":"4857","hR":"6595","stAng":"-8950887","swAng":"1091722"},{"c":"M","pts":[{"x":"22141","y":"4720"}]},{"c":"A","wR":"4365","hR":"5945","stAng":"-9809656","swAng":"1061181"},{"c":"M","pts":[{"x":"14000","y":"5192"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"-4002417","swAng":"739161"},{"c":"M","pts":[{"x":"4127","y":"15789"}]},{"c":"A","wR":"6753","hR":"9190","stAng":"9459261","swAng":"711490"}]}]},"corner":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj1","fmla":"*/ 100000 h ss"},{"name":"maxAdj2","fmla":"*/ 100000 w ss"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"x1","fmla":"*/ ss a2 100000"},{"name":"dy1","fmla":"*/ ss a1 100000"},{"name":"y1","fmla":"+- b 0 dy1"},{"name":"cx1","fmla":"*/ x1 1 2"},{"name":"cy1","fmla":"+/ y1 b 2"},{"name":"d","fmla":"+- w 0 h"},{"name":"it","fmla":"?: d y1 t"},{"name":"ir","fmla":"?: d r x1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"cornerTabs":{"gd":[{"name":"md","fmla":"mod w h 0"},{"name":"dx","fmla":"*/ 1 md 20"},{"name":"y1","fmla":"+- 0 b dx"},{"name":"x1","fmla":"+- 0 r dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"dx","y":"t"}]},{"c":"L","pts":[{"x":"l","y":"dx"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"dx","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"dx"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"Z"}]}]},"cube":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 0 adj 100000"},{"name":"y1","fmla":"*/ ss a 100000"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y2","fmla":"*/ y4 1 2"},{"name":"y3","fmla":"+/ y1 b 2"},{"name":"x4","fmla":"+- r 0 y1"},{"name":"x2","fmla":"*/ x4 1 2"},{"name":"x3","fmla":"+/ y1 r 2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"Z"}]},{"fill":"lightenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"y1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"y1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"M","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]}]}]},"curvedConnector2":{"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"wd2","y":"t"},{"x":"r","y":"hd2"},{"x":"r","y":"b"}]}]}]},"curvedConnector3":{"av":[{"name":"adj1","fmla":"val 50000"}],"gd":[{"name":"x2","fmla":"*/ w adj1 100000"},{"name":"x1","fmla":"+/ l x2 2"},{"name":"x3","fmla":"+/ r x2 2"},{"name":"y3","fmla":"*/ h 3 4"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"x1","y":"t"},{"x":"x2","y":"hd4"},{"x":"x2","y":"vc"}]},{"c":"C","pts":[{"x":"x2","y":"y3"},{"x":"x3","y":"b"},{"x":"r","y":"b"}]}]}]},"curvedConnector4":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"x2","fmla":"*/ w adj1 100000"},{"name":"x1","fmla":"+/ l x2 2"},{"name":"x3","fmla":"+/ r x2 2"},{"name":"x4","fmla":"+/ x2 x3 2"},{"name":"x5","fmla":"+/ x3 r 2"},{"name":"y4","fmla":"*/ h adj2 100000"},{"name":"y1","fmla":"+/ t y4 2"},{"name":"y2","fmla":"+/ t y1 2"},{"name":"y3","fmla":"+/ y1 y4 2"},{"name":"y5","fmla":"+/ b y4 2"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"x1","y":"t"},{"x":"x2","y":"y2"},{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x2","y":"y3"},{"x":"x4","y":"y4"},{"x":"x3","y":"y4"}]},{"c":"C","pts":[{"x":"x5","y":"y4"},{"x":"r","y":"y5"},{"x":"r","y":"b"}]}]}]},"curvedConnector5":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 50000"}],"gd":[{"name":"x3","fmla":"*/ w adj1 100000"},{"name":"x6","fmla":"*/ w adj3 100000"},{"name":"x1","fmla":"+/ x3 x6 2"},{"name":"x2","fmla":"+/ l x3 2"},{"name":"x4","fmla":"+/ x3 x1 2"},{"name":"x5","fmla":"+/ x6 x1 2"},{"name":"x7","fmla":"+/ x6 r 2"},{"name":"y4","fmla":"*/ h adj2 100000"},{"name":"y1","fmla":"+/ t y4 2"},{"name":"y2","fmla":"+/ t y1 2"},{"name":"y3","fmla":"+/ y1 y4 2"},{"name":"y5","fmla":"+/ b y4 2"},{"name":"y6","fmla":"+/ y5 y4 2"},{"name":"y7","fmla":"+/ y5 b 2"}],"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"x2","y":"t"},{"x":"x3","y":"y2"},{"x":"x3","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y3"},{"x":"x4","y":"y4"},{"x":"x1","y":"y4"}]},{"c":"C","pts":[{"x":"x5","y":"y4"},{"x":"x6","y":"y6"},{"x":"x6","y":"y5"}]},{"c":"C","pts":[{"x":"x6","y":"y7"},{"x":"x7","y":"b"},{"x":"r","y":"b"}]}]}]},"curvedDownArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw","fmla":"*/ ss a2 100000"},{"name":"q1","fmla":"+/ th aw 4"},{"name":"wR","fmla":"+- wd2 0 q1"},{"name":"q7","fmla":"*/ wR 2 1"},{"name":"q8","fmla":"*/ q7 q7 1"},{"name":"q9","fmla":"*/ th th 1"},{"name":"q10","fmla":"+- q8 0 q9"},{"name":"q11","fmla":"sqrt q10"},{"name":"idy","fmla":"*/ q11 h q7"},{"name":"maxAdj3","fmla":"*/ 100000 idy ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"ah","fmla":"*/ ss adj3 100000"},{"name":"x3","fmla":"+- wR th 0"},{"name":"q2","fmla":"*/ h h 1"},{"name":"q3","fmla":"*/ ah ah 1"},{"name":"q4","fmla":"+- q2 0 q3"},{"name":"q5","fmla":"sqrt q4"},{"name":"dx","fmla":"*/ q5 wR h"},{"name":"x5","fmla":"+- wR dx 0"},{"name":"x7","fmla":"+- x3 dx 0"},{"name":"q6","fmla":"+- aw 0 th"},{"name":"dh","fmla":"*/ q6 1 2"},{"name":"x4","fmla":"+- x5 0 dh"},{"name":"x8","fmla":"+- x7 dh 0"},{"name":"aw2","fmla":"*/ aw 1 2"},{"name":"x6","fmla":"+- r 0 aw2"},{"name":"y1","fmla":"+- b 0 ah"},{"name":"swAng","fmla":"at2 ah dx"},{"name":"mswAng","fmla":"+- 0 0 swAng"},{"name":"iy","fmla":"+- b 0 idy"},{"name":"ix","fmla":"+/ wR x3 2"},{"name":"q12","fmla":"*/ th 1 2"},{"name":"dang2","fmla":"at2 idy q12"},{"name":"stAng","fmla":"+- 3cd4 swAng 0"},{"name":"stAng2","fmla":"+- 3cd4 0 dang2"},{"name":"swAng2","fmla":"+- dang2 0 cd4"},{"name":"swAng3","fmla":"+- cd4 dang2 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"x6","y":"b"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng","swAng":"mswAng"},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"wR","hR":"h","stAng":"3cd4","swAng":"swAng"},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"ix","y":"iy"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng2","swAng":"swAng2"},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd2","swAng":"swAng3"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"ix","y":"iy"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng2","swAng":"swAng2"},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"wR","hR":"h","stAng":"3cd4","swAng":"swAng"},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"x6","y":"b"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng","swAng":"mswAng"}]}]},"curvedLeftArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"a1","fmla":"pin 0 adj1 a2"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw","fmla":"*/ ss a2 100000"},{"name":"q1","fmla":"+/ th aw 4"},{"name":"hR","fmla":"+- hd2 0 q1"},{"name":"q7","fmla":"*/ hR 2 1"},{"name":"q8","fmla":"*/ q7 q7 1"},{"name":"q9","fmla":"*/ th th 1"},{"name":"q10","fmla":"+- q8 0 q9"},{"name":"q11","fmla":"sqrt q10"},{"name":"idx","fmla":"*/ q11 w q7"},{"name":"maxAdj3","fmla":"*/ 100000 idx ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"ah","fmla":"*/ ss a3 100000"},{"name":"y3","fmla":"+- hR th 0"},{"name":"q2","fmla":"*/ w w 1"},{"name":"q3","fmla":"*/ ah ah 1"},{"name":"q4","fmla":"+- q2 0 q3"},{"name":"q5","fmla":"sqrt q4"},{"name":"dy","fmla":"*/ q5 hR w"},{"name":"y5","fmla":"+- hR dy 0"},{"name":"y7","fmla":"+- y3 dy 0"},{"name":"q6","fmla":"+- aw 0 th"},{"name":"dh","fmla":"*/ q6 1 2"},{"name":"y4","fmla":"+- y5 0 dh"},{"name":"y8","fmla":"+- y7 dh 0"},{"name":"aw2","fmla":"*/ aw 1 2"},{"name":"y6","fmla":"+- b 0 aw2"},{"name":"x1","fmla":"+- l ah 0"},{"name":"swAng","fmla":"at2 ah dy"},{"name":"mswAng","fmla":"+- 0 0 swAng"},{"name":"ix","fmla":"+- l idx 0"},{"name":"iy","fmla":"+/ hR y3 2"},{"name":"q12","fmla":"*/ th 1 2"},{"name":"dang2","fmla":"at2 idx q12"},{"name":"swAng2","fmla":"+- dang2 0 swAng"},{"name":"swAng3","fmla":"+- swAng dang2 0"},{"name":"stAng3","fmla":"+- 0 0 dang2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"y6"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"A","wR":"w","hR":"hR","stAng":"swAng","swAng":"swAng2"},{"c":"A","wR":"w","hR":"hR","stAng":"stAng3","swAng":"swAng3"},{"c":"L","pts":[{"x":"x1","y":"y8"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"y3"}]},{"c":"A","wR":"w","hR":"hR","stAng":"0","swAng":"-5400000"},{"c":"L","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"w","hR":"hR","stAng":"3cd4","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"r","y":"y3"}]},{"c":"A","wR":"w","hR":"hR","stAng":"0","swAng":"-5400000"},{"c":"L","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"w","hR":"hR","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"A","wR":"w","hR":"hR","stAng":"0","swAng":"swAng"},{"c":"L","pts":[{"x":"x1","y":"y8"}]},{"c":"L","pts":[{"x":"l","y":"y6"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"A","wR":"w","hR":"hR","stAng":"swAng","swAng":"swAng2"}]}]},"curvedRightArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"a1","fmla":"pin 0 adj1 a2"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw","fmla":"*/ ss a2 100000"},{"name":"q1","fmla":"+/ th aw 4"},{"name":"hR","fmla":"+- hd2 0 q1"},{"name":"q7","fmla":"*/ hR 2 1"},{"name":"q8","fmla":"*/ q7 q7 1"},{"name":"q9","fmla":"*/ th th 1"},{"name":"q10","fmla":"+- q8 0 q9"},{"name":"q11","fmla":"sqrt q10"},{"name":"idx","fmla":"*/ q11 w q7"},{"name":"maxAdj3","fmla":"*/ 100000 idx ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"ah","fmla":"*/ ss a3 100000"},{"name":"y3","fmla":"+- hR th 0"},{"name":"q2","fmla":"*/ w w 1"},{"name":"q3","fmla":"*/ ah ah 1"},{"name":"q4","fmla":"+- q2 0 q3"},{"name":"q5","fmla":"sqrt q4"},{"name":"dy","fmla":"*/ q5 hR w"},{"name":"y5","fmla":"+- hR dy 0"},{"name":"y7","fmla":"+- y3 dy 0"},{"name":"q6","fmla":"+- aw 0 th"},{"name":"dh","fmla":"*/ q6 1 2"},{"name":"y4","fmla":"+- y5 0 dh"},{"name":"y8","fmla":"+- y7 dh 0"},{"name":"aw2","fmla":"*/ aw 1 2"},{"name":"y6","fmla":"+- b 0 aw2"},{"name":"x1","fmla":"+- r 0 ah"},{"name":"swAng","fmla":"at2 ah dy"},{"name":"stAng","fmla":"+- cd2 0 swAng"},{"name":"mswAng","fmla":"+- 0 0 swAng"},{"name":"ix","fmla":"+- r 0 idx"},{"name":"iy","fmla":"+/ hR y3 2"},{"name":"q12","fmla":"*/ th 1 2"},{"name":"dang2","fmla":"at2 idx q12"},{"name":"swAng2","fmla":"+- dang2 0 cd4"},{"name":"swAng3","fmla":"+- cd4 dang2 0"},{"name":"stAng3","fmla":"+- cd2 0 dang2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"hR"}]},{"c":"A","wR":"w","hR":"hR","stAng":"cd2","swAng":"mswAng"},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"r","y":"y6"}]},{"c":"L","pts":[{"x":"x1","y":"y8"}]},{"c":"L","pts":[{"x":"x1","y":"y7"}]},{"c":"A","wR":"w","hR":"hR","stAng":"stAng","swAng":"swAng"},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"th"}]},{"c":"A","wR":"w","hR":"hR","stAng":"3cd4","swAng":"swAng2"},{"c":"A","wR":"w","hR":"hR","stAng":"stAng3","swAng":"swAng3"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"hR"}]},{"c":"A","wR":"w","hR":"hR","stAng":"cd2","swAng":"mswAng"},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"r","y":"y6"}]},{"c":"L","pts":[{"x":"x1","y":"y8"}]},{"c":"L","pts":[{"x":"x1","y":"y7"}]},{"c":"A","wR":"w","hR":"hR","stAng":"stAng","swAng":"swAng"},{"c":"L","pts":[{"x":"l","y":"hR"}]},{"c":"A","wR":"w","hR":"hR","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"th"}]},{"c":"A","wR":"w","hR":"hR","stAng":"3cd4","swAng":"swAng2"}]}]},"curvedUpArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw","fmla":"*/ ss a2 100000"},{"name":"q1","fmla":"+/ th aw 4"},{"name":"wR","fmla":"+- wd2 0 q1"},{"name":"q7","fmla":"*/ wR 2 1"},{"name":"q8","fmla":"*/ q7 q7 1"},{"name":"q9","fmla":"*/ th th 1"},{"name":"q10","fmla":"+- q8 0 q9"},{"name":"q11","fmla":"sqrt q10"},{"name":"idy","fmla":"*/ q11 h q7"},{"name":"maxAdj3","fmla":"*/ 100000 idy ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"ah","fmla":"*/ ss adj3 100000"},{"name":"x3","fmla":"+- wR th 0"},{"name":"q2","fmla":"*/ h h 1"},{"name":"q3","fmla":"*/ ah ah 1"},{"name":"q4","fmla":"+- q2 0 q3"},{"name":"q5","fmla":"sqrt q4"},{"name":"dx","fmla":"*/ q5 wR h"},{"name":"x5","fmla":"+- wR dx 0"},{"name":"x7","fmla":"+- x3 dx 0"},{"name":"q6","fmla":"+- aw 0 th"},{"name":"dh","fmla":"*/ q6 1 2"},{"name":"x4","fmla":"+- x5 0 dh"},{"name":"x8","fmla":"+- x7 dh 0"},{"name":"aw2","fmla":"*/ aw 1 2"},{"name":"x6","fmla":"+- r 0 aw2"},{"name":"y1","fmla":"+- t ah 0"},{"name":"swAng","fmla":"at2 ah dx"},{"name":"mswAng","fmla":"+- 0 0 swAng"},{"name":"iy","fmla":"+- t idy 0"},{"name":"ix","fmla":"+/ wR x3 2"},{"name":"q12","fmla":"*/ th 1 2"},{"name":"dang2","fmla":"at2 idy q12"},{"name":"swAng2","fmla":"+- dang2 0 swAng"},{"name":"mswAng2","fmla":"+- 0 0 swAng2"},{"name":"stAng3","fmla":"+- cd4 0 swAng"},{"name":"swAng3","fmla":"+- swAng dang2 0"},{"name":"stAng2","fmla":"+- cd4 0 dang2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"x6","y":"t"}]},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng3","swAng":"swAng3"},{"c":"A","wR":"wR","hR":"h","stAng":"stAng2","swAng":"swAng2"},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"wR","y":"b"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"th","y":"t"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd2","swAng":"-5400000"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"ix","y":"iy"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng2","swAng":"swAng2"},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x6","y":"t"}]},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"A","wR":"wR","hR":"h","stAng":"stAng3","swAng":"swAng"},{"c":"L","pts":[{"x":"wR","y":"b"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"th","y":"t"}]},{"c":"A","wR":"wR","hR":"h","stAng":"cd2","swAng":"-5400000"}]}]},"decagon":{"av":[{"name":"vf","fmla":"val 105146"}],"gd":[{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"dx1","fmla":"cos wd2 2160000"},{"name":"dx2","fmla":"cos wd2 4320000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"dy1","fmla":"sin shd2 4320000"},{"name":"dy2","fmla":"sin shd2 2160000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y4","fmla":"+- vc dy1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"Z"}]}]},"diagStripe":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 100000"},{"name":"x2","fmla":"*/ w a 100000"},{"name":"x1","fmla":"*/ x2 1 2"},{"name":"x3","fmla":"+/ x2 r 2"},{"name":"y2","fmla":"*/ h a 100000"},{"name":"y1","fmla":"*/ y2 1 2"},{"name":"y3","fmla":"+/ y2 b 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"diamond":{"gd":[{"name":"ir","fmla":"*/ w 3 4"},{"name":"ib","fmla":"*/ h 3 4"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"Z"}]}]},"dodecagon":{"gd":[{"name":"x1","fmla":"*/ w 2894 21600"},{"name":"x2","fmla":"*/ w 7906 21600"},{"name":"x3","fmla":"*/ w 13694 21600"},{"name":"x4","fmla":"*/ w 18706 21600"},{"name":"y1","fmla":"*/ h 2894 21600"},{"name":"y2","fmla":"*/ h 7906 21600"},{"name":"y3","fmla":"*/ h 13694 21600"},{"name":"y4","fmla":"*/ h 18706 21600"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"l","y":"y3"}]},{"c":"Z"}]}]},"donut":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dr","fmla":"*/ ss a 100000"},{"name":"iwd2","fmla":"+- wd2 0 dr"},{"name":"ihd2","fmla":"+- hd2 0 dr"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"},{"c":"M","pts":[{"x":"dr","y":"vc"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"cd2","swAng":"-5400000"},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"0","swAng":"-5400000"},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"3cd4","swAng":"-5400000"},{"c":"Z"}]}]},"doubleWave":{"av":[{"name":"adj1","fmla":"val 6250"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 12500"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"dx1","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs dx1"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx8","fmla":"?: of2 of2 0"},{"name":"x8","fmla":"+- r 0 dx8"},{"name":"dx3","fmla":"+/ dx2 x8 6"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"dx4","fmla":"+/ dx2 x8 3"},{"name":"x4","fmla":"+- x2 dx4 0"},{"name":"x5","fmla":"+/ x2 x8 2"},{"name":"x6","fmla":"+- x5 dx3 0"},{"name":"x7","fmla":"+/ x6 x8 2"},{"name":"x9","fmla":"+- l dx8 0"},{"name":"x15","fmla":"+- r dx2 0"},{"name":"x10","fmla":"+- x9 dx3 0"},{"name":"x11","fmla":"+- x9 dx4 0"},{"name":"x12","fmla":"+/ x9 x15 2"},{"name":"x13","fmla":"+- x12 dx3 0"},{"name":"x14","fmla":"+/ x13 x15 2"},{"name":"x16","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc dx1 0"},{"name":"il","fmla":"max x2 x9"},{"name":"ir","fmla":"min x8 x15"},{"name":"it","fmla":"*/ h a1 50000"},{"name":"ib","fmla":"+- b 0 it"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y2"},{"x":"x4","y":"y3"},{"x":"x5","y":"y1"}]},{"c":"C","pts":[{"x":"x6","y":"y2"},{"x":"x7","y":"y3"},{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"x15","y":"y4"}]},{"c":"C","pts":[{"x":"x14","y":"y6"},{"x":"x13","y":"y5"},{"x":"x12","y":"y4"}]},{"c":"C","pts":[{"x":"x11","y":"y6"},{"x":"x10","y":"y5"},{"x":"x9","y":"y4"}]},{"c":"Z"}]}]},"downArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 h ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dy1","fmla":"*/ ss a2 100000"},{"name":"y1","fmla":"+- b 0 dy1"},{"name":"dx1","fmla":"*/ w a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"dy2","fmla":"*/ x1 dy1 wd2"},{"name":"y2","fmla":"+- y1 dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"Z"}]}]},"downArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 64977"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 100000 h ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss h"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dx1","fmla":"*/ ss a2 100000"},{"name":"dx2","fmla":"*/ ss a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"dy3","fmla":"*/ ss a3 100000"},{"name":"y3","fmla":"+- b 0 dy3"},{"name":"y2","fmla":"*/ h a4 100000"},{"name":"y1","fmla":"*/ y2 1 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"Z"}]}]},"ellipse":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"ellipseRibbon":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 12500"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 25000 adj2 75000"},{"name":"q10","fmla":"+- 100000 0 a1"},{"name":"q11","fmla":"*/ q10 1 2"},{"name":"q12","fmla":"+- a1 0 q11"},{"name":"minAdj3","fmla":"max 0 q12"},{"name":"a3","fmla":"pin minAdj3 adj3 a1"},{"name":"dx2","fmla":"*/ w a2 200000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- x2 wd8 0"},{"name":"x4","fmla":"+- r 0 x3"},{"name":"x5","fmla":"+- r 0 x2"},{"name":"x6","fmla":"+- r 0 wd8"},{"name":"dy1","fmla":"*/ h a3 100000"},{"name":"f1","fmla":"*/ 4 dy1 w"},{"name":"q1","fmla":"*/ x3 x3 w"},{"name":"q2","fmla":"+- x3 0 q1"},{"name":"y1","fmla":"*/ f1 q2 1"},{"name":"cx1","fmla":"*/ x3 1 2"},{"name":"cy1","fmla":"*/ f1 cx1 1"},{"name":"cx2","fmla":"+- r 0 cx1"},{"name":"q1","fmla":"*/ h a1 100000"},{"name":"dy3","fmla":"+- q1 0 dy1"},{"name":"q3","fmla":"*/ x2 x2 w"},{"name":"q4","fmla":"+- x2 0 q3"},{"name":"q5","fmla":"*/ f1 q4 1"},{"name":"y3","fmla":"+- q5 dy3 0"},{"name":"q6","fmla":"+- dy1 dy3 y3"},{"name":"q7","fmla":"+- q6 dy1 0"},{"name":"cy3","fmla":"+- q7 dy3 0"},{"name":"rh","fmla":"+- b 0 q1"},{"name":"q8","fmla":"*/ dy1 14 16"},{"name":"y2","fmla":"+/ q8 rh 2"},{"name":"y5","fmla":"+- q5 rh 0"},{"name":"y6","fmla":"+- y3 rh 0"},{"name":"cx4","fmla":"*/ x2 1 2"},{"name":"q9","fmla":"*/ f1 cx4 1"},{"name":"cy4","fmla":"+- q9 rh 0"},{"name":"cx5","fmla":"+- r 0 cx4"},{"name":"cy6","fmla":"+- cy3 rh 0"},{"name":"y7","fmla":"+- y1 dy3 0"},{"name":"cy7","fmla":"+- q1 q1 y7"},{"name":"y8","fmla":"+- b 0 dy1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"Q","pts":[{"x":"cx1","y":"cy1"},{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"Q","pts":[{"x":"cx2","y":"cy1"},{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"rh"}]},{"c":"Q","pts":[{"x":"cx5","y":"cy4"},{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"x5","y":"y6"}]},{"c":"Q","pts":[{"x":"hc","y":"cy6"},{"x":"x2","y":"y6"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"Q","pts":[{"x":"cx4","y":"cy4"},{"x":"l","y":"rh"}]},{"c":"L","pts":[{"x":"wd8","y":"y2"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x3","y":"y7"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y7"}]},{"c":"Q","pts":[{"x":"hc","y":"cy7"},{"x":"x3","y":"y7"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"Q","pts":[{"x":"cx1","y":"cy1"},{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"Q","pts":[{"x":"cx2","y":"cy1"},{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"rh"}]},{"c":"Q","pts":[{"x":"cx5","y":"cy4"},{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"x5","y":"y6"}]},{"c":"Q","pts":[{"x":"hc","y":"cy6"},{"x":"x2","y":"y6"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"Q","pts":[{"x":"cx4","y":"cy4"},{"x":"l","y":"rh"}]},{"c":"L","pts":[{"x":"wd8","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x2","y":"y5"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"M","pts":[{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x5","y":"y5"}]},{"c":"M","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y7"}]},{"c":"M","pts":[{"x":"x4","y":"y7"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]}]}]},"ellipseRibbon2":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 12500"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 25000 adj2 75000"},{"name":"q10","fmla":"+- 100000 0 a1"},{"name":"q11","fmla":"*/ q10 1 2"},{"name":"q12","fmla":"+- a1 0 q11"},{"name":"minAdj3","fmla":"max 0 q12"},{"name":"a3","fmla":"pin minAdj3 adj3 a1"},{"name":"dx2","fmla":"*/ w a2 200000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- x2 wd8 0"},{"name":"x4","fmla":"+- r 0 x3"},{"name":"x5","fmla":"+- r 0 x2"},{"name":"x6","fmla":"+- r 0 wd8"},{"name":"dy1","fmla":"*/ h a3 100000"},{"name":"f1","fmla":"*/ 4 dy1 w"},{"name":"q1","fmla":"*/ x3 x3 w"},{"name":"q2","fmla":"+- x3 0 q1"},{"name":"u1","fmla":"*/ f1 q2 1"},{"name":"y1","fmla":"+- b 0 u1"},{"name":"cx1","fmla":"*/ x3 1 2"},{"name":"cu1","fmla":"*/ f1 cx1 1"},{"name":"cy1","fmla":"+- b 0 cu1"},{"name":"cx2","fmla":"+- r 0 cx1"},{"name":"q1","fmla":"*/ h a1 100000"},{"name":"dy3","fmla":"+- q1 0 dy1"},{"name":"q3","fmla":"*/ x2 x2 w"},{"name":"q4","fmla":"+- x2 0 q3"},{"name":"q5","fmla":"*/ f1 q4 1"},{"name":"u3","fmla":"+- q5 dy3 0"},{"name":"y3","fmla":"+- b 0 u3"},{"name":"q6","fmla":"+- dy1 dy3 u3"},{"name":"q7","fmla":"+- q6 dy1 0"},{"name":"cu3","fmla":"+- q7 dy3 0"},{"name":"cy3","fmla":"+- b 0 cu3"},{"name":"rh","fmla":"+- b 0 q1"},{"name":"q8","fmla":"*/ dy1 14 16"},{"name":"u2","fmla":"+/ q8 rh 2"},{"name":"y2","fmla":"+- b 0 u2"},{"name":"u5","fmla":"+- q5 rh 0"},{"name":"y5","fmla":"+- b 0 u5"},{"name":"u6","fmla":"+- u3 rh 0"},{"name":"y6","fmla":"+- b 0 u6"},{"name":"cx4","fmla":"*/ x2 1 2"},{"name":"q9","fmla":"*/ f1 cx4 1"},{"name":"cu4","fmla":"+- q9 rh 0"},{"name":"cy4","fmla":"+- b 0 cu4"},{"name":"cx5","fmla":"+- r 0 cx4"},{"name":"cu6","fmla":"+- cu3 rh 0"},{"name":"cy6","fmla":"+- b 0 cu6"},{"name":"u7","fmla":"+- u1 dy3 0"},{"name":"y7","fmla":"+- b 0 u7"},{"name":"cu7","fmla":"+- q1 q1 u7"},{"name":"cy7","fmla":"+- b 0 cu7"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"Q","pts":[{"x":"cx1","y":"cy1"},{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"Q","pts":[{"x":"cx2","y":"cy1"},{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"q1"}]},{"c":"Q","pts":[{"x":"cx5","y":"cy4"},{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"x5","y":"y6"}]},{"c":"Q","pts":[{"x":"hc","y":"cy6"},{"x":"x2","y":"y6"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"Q","pts":[{"x":"cx4","y":"cy4"},{"x":"l","y":"q1"}]},{"c":"L","pts":[{"x":"wd8","y":"y2"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x3","y":"y7"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y7"}]},{"c":"Q","pts":[{"x":"hc","y":"cy7"},{"x":"x3","y":"y7"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"wd8","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"q1"}]},{"c":"Q","pts":[{"x":"cx4","y":"cy4"},{"x":"x2","y":"y5"}]},{"c":"L","pts":[{"x":"x2","y":"y6"}]},{"c":"Q","pts":[{"x":"hc","y":"cy6"},{"x":"x5","y":"y6"}]},{"c":"L","pts":[{"x":"x5","y":"y5"}]},{"c":"Q","pts":[{"x":"cx5","y":"cy4"},{"x":"r","y":"q1"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Q","pts":[{"x":"cx2","y":"cy1"},{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x5","y":"y3"}]},{"c":"Q","pts":[{"x":"hc","y":"cy3"},{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"Q","pts":[{"x":"cx1","y":"cy1"},{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"M","pts":[{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"x5","y":"y3"}]},{"c":"M","pts":[{"x":"x3","y":"y7"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"M","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x4","y":"y7"}]}]}]},"flowChartAlternateProcess":{"gd":[{"name":"x2","fmla":"+- r 0 ssd6"},{"name":"y2","fmla":"+- b 0 ssd6"},{"name":"il","fmla":"*/ ssd6 29289 100000"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"ssd6"}]},{"c":"A","wR":"ssd6","hR":"ssd6","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"ssd6","hR":"ssd6","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"ssd6","hR":"ssd6","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"ssd6","y":"b"}]},{"c":"A","wR":"ssd6","hR":"ssd6","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"flowChartCollate":{"gd":[{"name":"ir","fmla":"*/ w 3 4"},{"name":"ib","fmla":"*/ h 3 4"}],"paths":[{"w":2,"h":2,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"2","y":"2"}]},{"c":"L","pts":[{"x":"0","y":"2"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"Z"}]}]},"flowChartConnector":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"flowChartDecision":{"gd":[{"name":"ir","fmla":"*/ w 3 4"},{"name":"ib","fmla":"*/ h 3 4"}],"paths":[{"w":2,"h":2,"cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]}]},"flowChartDelay":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"flowChartDisplay":{"gd":[{"name":"x2","fmla":"*/ w 5 6"}],"paths":[{"w":6,"h":6,"cmds":[{"c":"M","pts":[{"x":"0","y":"3"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"A","wR":"1","hR":"3","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"1","y":"6"}]},{"c":"Z"}]}]},"flowChartDocument":{"gd":[{"name":"y1","fmla":"*/ h 17322 21600"},{"name":"y2","fmla":"*/ h 20172 21600"}],"paths":[{"w":21600,"h":21600,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"17322"}]},{"c":"C","pts":[{"x":"10800","y":"17322"},{"x":"10800","y":"23922"},{"x":"0","y":"20172"}]},{"c":"Z"}]}]},"flowChartExtract":{"gd":[{"name":"x2","fmla":"*/ w 3 4"}],"paths":[{"w":2,"h":2,"cmds":[{"c":"M","pts":[{"x":"0","y":"2"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"2"}]},{"c":"Z"}]}]},"flowChartInputOutput":{"gd":[{"name":"x3","fmla":"*/ w 2 5"},{"name":"x4","fmla":"*/ w 3 5"},{"name":"x5","fmla":"*/ w 4 5"},{"name":"x6","fmla":"*/ w 9 10"}],"paths":[{"w":5,"h":5,"cmds":[{"c":"M","pts":[{"x":"0","y":"5"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"4","y":"5"}]},{"c":"Z"}]}]},"flowChartInternalStorage":{"paths":[{"w":1,"h":1,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"0","y":"1"}]},{"c":"Z"}]},{"w":8,"h":8,"fill":"none","cmds":[{"c":"M","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"8"}]},{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"8","y":"1"}]}]},{"w":1,"h":1,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"0","y":"1"}]},{"c":"Z"}]}]},"flowChartMagneticDisk":{"gd":[{"name":"y3","fmla":"*/ h 5 6"}],"paths":[{"w":6,"h":6,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"A","wR":"3","hR":"1","stAng":"cd2","swAng":"cd2"},{"c":"L","pts":[{"x":"6","y":"5"}]},{"c":"A","wR":"3","hR":"1","stAng":"0","swAng":"cd2"},{"c":"Z"}]},{"w":6,"h":6,"fill":"none","cmds":[{"c":"M","pts":[{"x":"6","y":"1"}]},{"c":"A","wR":"3","hR":"1","stAng":"0","swAng":"cd2"}]},{"w":6,"h":6,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"A","wR":"3","hR":"1","stAng":"cd2","swAng":"cd2"},{"c":"L","pts":[{"x":"6","y":"5"}]},{"c":"A","wR":"3","hR":"1","stAng":"0","swAng":"cd2"},{"c":"Z"}]}]},"flowChartMagneticDrum":{"gd":[{"name":"x2","fmla":"*/ w 2 3"}],"paths":[{"w":6,"h":6,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"A","wR":"1","hR":"3","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"1","y":"6"}]},{"c":"A","wR":"1","hR":"3","stAng":"cd4","swAng":"cd2"},{"c":"Z"}]},{"w":6,"h":6,"fill":"none","cmds":[{"c":"M","pts":[{"x":"5","y":"6"}]},{"c":"A","wR":"1","hR":"3","stAng":"cd4","swAng":"cd2"}]},{"w":6,"h":6,"fill":"none","cmds":[{"c":"M","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"A","wR":"1","hR":"3","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"1","y":"6"}]},{"c":"A","wR":"1","hR":"3","stAng":"cd4","swAng":"cd2"},{"c":"Z"}]}]},"flowChartMagneticTape":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"},{"name":"ang1","fmla":"at2 w h"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"hc","y":"b"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"ang1"},{"c":"L","pts":[{"x":"r","y":"ib"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"flowChartManualInput":{"paths":[{"w":5,"h":5,"cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"5"}]},{"c":"L","pts":[{"x":"0","y":"5"}]},{"c":"Z"}]}]},"flowChartManualOperation":{"gd":[{"name":"x3","fmla":"*/ w 4 5"},{"name":"x4","fmla":"*/ w 9 10"}],"paths":[{"w":5,"h":5,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"4","y":"5"}]},{"c":"L","pts":[{"x":"1","y":"5"}]},{"c":"Z"}]}]},"flowChartMerge":{"gd":[{"name":"x2","fmla":"*/ w 3 4"}],"paths":[{"w":2,"h":2,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]}]},"flowChartMultidocument":{"gd":[{"name":"y2","fmla":"*/ h 3675 21600"},{"name":"y8","fmla":"*/ h 20782 21600"},{"name":"x3","fmla":"*/ w 9298 21600"},{"name":"x4","fmla":"*/ w 12286 21600"},{"name":"x5","fmla":"*/ w 18595 21600"}],"paths":[{"w":21600,"h":21600,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"20782"}]},{"c":"C","pts":[{"x":"9298","y":"23542"},{"x":"9298","y":"18022"},{"x":"18595","y":"18022"}]},{"c":"L","pts":[{"x":"18595","y":"3675"}]},{"c":"L","pts":[{"x":"0","y":"3675"}]},{"c":"Z"},{"c":"M","pts":[{"x":"1532","y":"3675"}]},{"c":"L","pts":[{"x":"1532","y":"1815"}]},{"c":"L","pts":[{"x":"20000","y":"1815"}]},{"c":"L","pts":[{"x":"20000","y":"16252"}]},{"c":"C","pts":[{"x":"19298","y":"16252"},{"x":"18595","y":"16352"},{"x":"18595","y":"16352"}]},{"c":"L","pts":[{"x":"18595","y":"3675"}]},{"c":"Z"},{"c":"M","pts":[{"x":"2972","y":"1815"}]},{"c":"L","pts":[{"x":"2972","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"14392"}]},{"c":"C","pts":[{"x":"20800","y":"14392"},{"x":"20000","y":"14467"},{"x":"20000","y":"14467"}]},{"c":"L","pts":[{"x":"20000","y":"1815"}]},{"c":"Z"}]},{"w":21600,"h":21600,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"3675"}]},{"c":"L","pts":[{"x":"18595","y":"3675"}]},{"c":"L","pts":[{"x":"18595","y":"18022"}]},{"c":"C","pts":[{"x":"9298","y":"18022"},{"x":"9298","y":"23542"},{"x":"0","y":"20782"}]},{"c":"Z"},{"c":"M","pts":[{"x":"1532","y":"3675"}]},{"c":"L","pts":[{"x":"1532","y":"1815"}]},{"c":"L","pts":[{"x":"20000","y":"1815"}]},{"c":"L","pts":[{"x":"20000","y":"16252"}]},{"c":"C","pts":[{"x":"19298","y":"16252"},{"x":"18595","y":"16352"},{"x":"18595","y":"16352"}]},{"c":"M","pts":[{"x":"2972","y":"1815"}]},{"c":"L","pts":[{"x":"2972","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"0"}]},{"c":"L","pts":[{"x":"21600","y":"14392"}]},{"c":"C","pts":[{"x":"20800","y":"14392"},{"x":"20000","y":"14467"},{"x":"20000","y":"14467"}]}]},{"w":21600,"h":21600,"fill":"none","stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"20782"}]},{"c":"C","pts":[{"x":"9298","y":"23542"},{"x":"9298","y":"18022"},{"x":"18595","y":"18022"}]},{"c":"L","pts":[{"x":"18595","y":"16352"}]},{"c":"C","pts":[{"x":"18595","y":"16352"},{"x":"19298","y":"16252"},{"x":"20000","y":"16252"}]},{"c":"L","pts":[{"x":"20000","y":"14467"}]},{"c":"C","pts":[{"x":"20000","y":"14467"},{"x":"20800","y":"14392"},{"x":"21600","y":"14392"}]},{"c":"L","pts":[{"x":"21600","y":"0"}]},{"c":"L","pts":[{"x":"2972","y":"0"}]},{"c":"L","pts":[{"x":"2972","y":"1815"}]},{"c":"L","pts":[{"x":"1532","y":"1815"}]},{"c":"L","pts":[{"x":"1532","y":"3675"}]},{"c":"L","pts":[{"x":"0","y":"3675"}]},{"c":"Z"}]}]},"flowChartOfflineStorage":{"gd":[{"name":"x4","fmla":"*/ w 3 4"}],"paths":[{"w":2,"h":2,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]},{"w":5,"h":5,"fill":"none","cmds":[{"c":"M","pts":[{"x":"2","y":"4"}]},{"c":"L","pts":[{"x":"3","y":"4"}]}]},{"w":2,"h":2,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]}]},"flowChartOffpageConnector":{"gd":[{"name":"y1","fmla":"*/ h 4 5"}],"paths":[{"w":10,"h":10,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"10","y":"0"}]},{"c":"L","pts":[{"x":"10","y":"8"}]},{"c":"L","pts":[{"x":"5","y":"10"}]},{"c":"L","pts":[{"x":"0","y":"8"}]},{"c":"Z"}]}]},"flowChartOnlineStorage":{"gd":[{"name":"x2","fmla":"*/ w 5 6"}],"paths":[{"w":6,"h":6,"cmds":[{"c":"M","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"6","y":"0"}]},{"c":"A","wR":"1","hR":"3","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"1","y":"6"}]},{"c":"A","wR":"1","hR":"3","stAng":"cd4","swAng":"cd2"},{"c":"Z"}]}]},"flowChartOr":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"flowChartPredefinedProcess":{"gd":[{"name":"x2","fmla":"*/ w 7 8"}],"paths":[{"w":1,"h":1,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"0","y":"1"}]},{"c":"Z"}]},{"w":8,"h":8,"fill":"none","cmds":[{"c":"M","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"8"}]},{"c":"M","pts":[{"x":"7","y":"0"}]},{"c":"L","pts":[{"x":"7","y":"8"}]}]},{"w":1,"h":1,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"0","y":"1"}]},{"c":"Z"}]}]},"flowChartPreparation":{"gd":[{"name":"x2","fmla":"*/ w 4 5"}],"paths":[{"w":10,"h":10,"cmds":[{"c":"M","pts":[{"x":"0","y":"5"}]},{"c":"L","pts":[{"x":"2","y":"0"}]},{"c":"L","pts":[{"x":"8","y":"0"}]},{"c":"L","pts":[{"x":"10","y":"5"}]},{"c":"L","pts":[{"x":"8","y":"10"}]},{"c":"L","pts":[{"x":"2","y":"10"}]},{"c":"Z"}]}]},"flowChartProcess":{"paths":[{"w":1,"h":1,"cmds":[{"c":"M","pts":[{"x":"0","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"1","y":"1"}]},{"c":"L","pts":[{"x":"0","y":"1"}]},{"c":"Z"}]}]},"flowChartPunchedCard":{"paths":[{"w":5,"h":5,"cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"0"}]},{"c":"L","pts":[{"x":"5","y":"5"}]},{"c":"L","pts":[{"x":"0","y":"5"}]},{"c":"Z"}]}]},"flowChartPunchedTape":{"gd":[{"name":"y2","fmla":"*/ h 9 10"},{"name":"ib","fmla":"*/ h 4 5"}],"paths":[{"w":20,"h":20,"cmds":[{"c":"M","pts":[{"x":"0","y":"2"}]},{"c":"A","wR":"5","hR":"2","stAng":"cd2","swAng":"-10800000"},{"c":"A","wR":"5","hR":"2","stAng":"cd2","swAng":"cd2"},{"c":"L","pts":[{"x":"20","y":"18"}]},{"c":"A","wR":"5","hR":"2","stAng":"0","swAng":"-10800000"},{"c":"A","wR":"5","hR":"2","stAng":"0","swAng":"cd2"},{"c":"Z"}]}]},"flowChartSort":{"gd":[{"name":"ir","fmla":"*/ w 3 4"},{"name":"ib","fmla":"*/ h 3 4"}],"paths":[{"w":2,"h":2,"stroke":"false","cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]},{"w":2,"h":2,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"2","y":"1"}]}]},{"w":2,"h":2,"fill":"none","cmds":[{"c":"M","pts":[{"x":"0","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"0"}]},{"c":"L","pts":[{"x":"2","y":"1"}]},{"c":"L","pts":[{"x":"1","y":"2"}]},{"c":"Z"}]}]},"flowChartSummingJunction":{"gd":[{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"il","y":"it"}]},{"c":"L","pts":[{"x":"ir","y":"ib"}]},{"c":"M","pts":[{"x":"ir","y":"it"}]},{"c":"L","pts":[{"x":"il","y":"ib"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"flowChartTerminator":{"gd":[{"name":"il","fmla":"*/ w 1018 21600"},{"name":"ir","fmla":"*/ w 20582 21600"},{"name":"it","fmla":"*/ h 3163 21600"},{"name":"ib","fmla":"*/ h 18437 21600"}],"paths":[{"w":21600,"h":21600,"cmds":[{"c":"M","pts":[{"x":"3475","y":"0"}]},{"c":"L","pts":[{"x":"18125","y":"0"}]},{"c":"A","wR":"3475","hR":"10800","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"3475","y":"21600"}]},{"c":"A","wR":"3475","hR":"10800","stAng":"cd4","swAng":"cd2"},{"c":"Z"}]}]},"foldedCorner":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dy2","fmla":"*/ ss a 100000"},{"name":"dy1","fmla":"*/ dy2 1 5"},{"name":"x1","fmla":"+- r 0 dy2"},{"name":"x2","fmla":"+- x1 dy1 0"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"y1","fmla":"+- y2 dy1 0"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]}]},"frame":{"av":[{"name":"adj1","fmla":"val 12500"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"x1","fmla":"*/ ss a1 100000"},{"name":"x4","fmla":"+- r 0 x1"},{"name":"y4","fmla":"+- b 0 x1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x1","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"x1"}]},{"c":"Z"}]}]},"funnel":{"gd":[{"name":"d","fmla":"*/ ss 1 20"},{"name":"rw2","fmla":"+- wd2 0 d"},{"name":"rh2","fmla":"+- hd4 0 d"},{"name":"t1","fmla":"cos wd2 480000"},{"name":"t2","fmla":"sin hd4 480000"},{"name":"da","fmla":"at2 t1 t2"},{"name":"2da","fmla":"*/ da 2 1"},{"name":"stAng1","fmla":"+- cd2 0 da"},{"name":"swAng1","fmla":"+- cd2 2da 0"},{"name":"swAng3","fmla":"+- cd2 0 2da"},{"name":"rw3","fmla":"*/ wd2 1 4"},{"name":"rh3","fmla":"*/ hd4 1 4"},{"name":"ct1","fmla":"cos hd4 stAng1"},{"name":"st1","fmla":"sin wd2 stAng1"},{"name":"m1","fmla":"mod ct1 st1 0"},{"name":"n1","fmla":"*/ wd2 hd4 m1"},{"name":"dx1","fmla":"cos n1 stAng1"},{"name":"dy1","fmla":"sin n1 stAng1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- hd4 dy1 0"},{"name":"ct3","fmla":"cos rh3 da"},{"name":"st3","fmla":"sin rw3 da"},{"name":"m3","fmla":"mod ct3 st3 0"},{"name":"n3","fmla":"*/ rw3 rh3 m3"},{"name":"dx3","fmla":"cos n3 da"},{"name":"dy3","fmla":"sin n3 da"},{"name":"x3","fmla":"+- hc dx3 0"},{"name":"vc3","fmla":"+- b 0 rh3"},{"name":"y2","fmla":"+- vc3 dy3 0"},{"name":"x2","fmla":"+- wd2 0 rw2"},{"name":"cd","fmla":"*/ cd2 2 1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd4","stAng":"stAng1","swAng":"swAng1"},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"A","wR":"rw3","hR":"rh3","stAng":"da","swAng":"swAng3"},{"c":"Z"},{"c":"M","pts":[{"x":"x2","y":"hd4"}]},{"c":"A","wR":"rw2","hR":"rh2","stAng":"cd2","swAng":"-21600000"},{"c":"Z"}]}]},"gear6":{"av":[{"name":"adj1","fmla":"val 15000"},{"name":"adj2","fmla":"val 3526"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 20000"},{"name":"a2","fmla":"pin 0 adj2 5358"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"lFD","fmla":"*/ ss a2 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"l2","fmla":"*/ lFD 1 2"},{"name":"l3","fmla":"+- th2 l2 0"},{"name":"rh","fmla":"+- hd2 0 th"},{"name":"rw","fmla":"+- wd2 0 th"},{"name":"dr","fmla":"+- rw 0 rh"},{"name":"maxr","fmla":"?: dr rh rw"},{"name":"ha","fmla":"at2 maxr l3"},{"name":"aA1","fmla":"+- 19800000 0 ha"},{"name":"aD1","fmla":"+- 19800000 ha 0"},{"name":"ta11","fmla":"cos rw aA1"},{"name":"ta12","fmla":"sin rh aA1"},{"name":"bA1","fmla":"at2 ta11 ta12"},{"name":"cta1","fmla":"cos rh bA1"},{"name":"sta1","fmla":"sin rw bA1"},{"name":"ma1","fmla":"mod cta1 sta1 0"},{"name":"na1","fmla":"*/ rw rh ma1"},{"name":"dxa1","fmla":"cos na1 bA1"},{"name":"dya1","fmla":"sin na1 bA1"},{"name":"xA1","fmla":"+- hc dxa1 0"},{"name":"yA1","fmla":"+- vc dya1 0"},{"name":"td11","fmla":"cos rw aD1"},{"name":"td12","fmla":"sin rh aD1"},{"name":"bD1","fmla":"at2 td11 td12"},{"name":"ctd1","fmla":"cos rh bD1"},{"name":"std1","fmla":"sin rw bD1"},{"name":"md1","fmla":"mod ctd1 std1 0"},{"name":"nd1","fmla":"*/ rw rh md1"},{"name":"dxd1","fmla":"cos nd1 bD1"},{"name":"dyd1","fmla":"sin nd1 bD1"},{"name":"xD1","fmla":"+- hc dxd1 0"},{"name":"yD1","fmla":"+- vc dyd1 0"},{"name":"xAD1","fmla":"+- xA1 0 xD1"},{"name":"yAD1","fmla":"+- yA1 0 yD1"},{"name":"lAD1","fmla":"mod xAD1 yAD1 0"},{"name":"a1","fmla":"at2 yAD1 xAD1"},{"name":"dxF1","fmla":"sin lFD a1"},{"name":"dyF1","fmla":"cos lFD a1"},{"name":"xF1","fmla":"+- xD1 dxF1 0"},{"name":"yF1","fmla":"+- yD1 dyF1 0"},{"name":"xE1","fmla":"+- xA1 0 dxF1"},{"name":"yE1","fmla":"+- yA1 0 dyF1"},{"name":"yC1t","fmla":"sin th a1"},{"name":"xC1t","fmla":"cos th a1"},{"name":"yC1","fmla":"+- yF1 yC1t 0"},{"name":"xC1","fmla":"+- xF1 0 xC1t"},{"name":"yB1","fmla":"+- yE1 yC1t 0"},{"name":"xB1","fmla":"+- xE1 0 xC1t"},{"name":"aD6","fmla":"+- 3cd4 ha 0"},{"name":"td61","fmla":"cos rw aD6"},{"name":"td62","fmla":"sin rh aD6"},{"name":"bD6","fmla":"at2 td61 td62"},{"name":"ctd6","fmla":"cos rh bD6"},{"name":"std6","fmla":"sin rw bD6"},{"name":"md6","fmla":"mod ctd6 std6 0"},{"name":"nd6","fmla":"*/ rw rh md6"},{"name":"dxd6","fmla":"cos nd6 bD6"},{"name":"dyd6","fmla":"sin nd6 bD6"},{"name":"xD6","fmla":"+- hc dxd6 0"},{"name":"yD6","fmla":"+- vc dyd6 0"},{"name":"xA6","fmla":"+- hc 0 dxd6"},{"name":"xF6","fmla":"+- xD6 0 lFD"},{"name":"xE6","fmla":"+- xA6 lFD 0"},{"name":"yC6","fmla":"+- yD6 0 th"},{"name":"swAng1","fmla":"+- bA1 0 bD6"},{"name":"aA2","fmla":"+- 1800000 0 ha"},{"name":"aD2","fmla":"+- 1800000 ha 0"},{"name":"ta21","fmla":"cos rw aA2"},{"name":"ta22","fmla":"sin rh aA2"},{"name":"bA2","fmla":"at2 ta21 ta22"},{"name":"yA2","fmla":"+- h 0 yD1"},{"name":"td21","fmla":"cos rw aD2"},{"name":"td22","fmla":"sin rh aD2"},{"name":"bD2","fmla":"at2 td21 td22"},{"name":"yD2","fmla":"+- h 0 yA1"},{"name":"yC2","fmla":"+- h 0 yB1"},{"name":"yB2","fmla":"+- h 0 yC1"},{"name":"xB2","fmla":"val xC1"},{"name":"swAng2","fmla":"+- bA2 0 bD1"},{"name":"aD3","fmla":"+- cd4 ha 0"},{"name":"td31","fmla":"cos rw aD3"},{"name":"td32","fmla":"sin rh aD3"},{"name":"bD3","fmla":"at2 td31 td32"},{"name":"yD3","fmla":"+- h 0 yD6"},{"name":"yB3","fmla":"+- h 0 yC6"},{"name":"aD4","fmla":"+- 9000000 ha 0"},{"name":"td41","fmla":"cos rw aD4"},{"name":"td42","fmla":"sin rh aD4"},{"name":"bD4","fmla":"at2 td41 td42"},{"name":"xD4","fmla":"+- w 0 xD1"},{"name":"xC4","fmla":"+- w 0 xC1"},{"name":"xB4","fmla":"+- w 0 xB1"},{"name":"aD5","fmla":"+- 12600000 ha 0"},{"name":"td51","fmla":"cos rw aD5"},{"name":"td52","fmla":"sin rh aD5"},{"name":"bD5","fmla":"at2 td51 td52"},{"name":"xD5","fmla":"+- w 0 xA1"},{"name":"xC5","fmla":"+- w 0 xB1"},{"name":"xB5","fmla":"+- w 0 xC1"},{"name":"xCxn1","fmla":"+/ xB1 xC1 2"},{"name":"yCxn1","fmla":"+/ yB1 yC1 2"},{"name":"yCxn2","fmla":"+- b 0 yCxn1"},{"name":"xCxn4","fmla":"+/ r 0 xCxn1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xA1","y":"yA1"}]},{"c":"L","pts":[{"x":"xB1","y":"yB1"}]},{"c":"L","pts":[{"x":"xC1","y":"yC1"}]},{"c":"L","pts":[{"x":"xD1","y":"yD1"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD1","swAng":"swAng2"},{"c":"L","pts":[{"x":"xC1","y":"yB2"}]},{"c":"L","pts":[{"x":"xB1","y":"yC2"}]},{"c":"L","pts":[{"x":"xA1","y":"yD2"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD2","swAng":"swAng1"},{"c":"L","pts":[{"x":"xF6","y":"yB3"}]},{"c":"L","pts":[{"x":"xE6","y":"yB3"}]},{"c":"L","pts":[{"x":"xA6","y":"yD3"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD3","swAng":"swAng1"},{"c":"L","pts":[{"x":"xB4","y":"yC2"}]},{"c":"L","pts":[{"x":"xC4","y":"yB2"}]},{"c":"L","pts":[{"x":"xD4","y":"yA2"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD4","swAng":"swAng2"},{"c":"L","pts":[{"x":"xB5","y":"yC1"}]},{"c":"L","pts":[{"x":"xC5","y":"yB1"}]},{"c":"L","pts":[{"x":"xD5","y":"yA1"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD5","swAng":"swAng1"},{"c":"L","pts":[{"x":"xE6","y":"yC6"}]},{"c":"L","pts":[{"x":"xF6","y":"yC6"}]},{"c":"L","pts":[{"x":"xD6","y":"yD6"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD6","swAng":"swAng1"},{"c":"Z"}]}]},"gear9":{"av":[{"name":"adj1","fmla":"val 10000"},{"name":"adj2","fmla":"val 1763"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 20000"},{"name":"a2","fmla":"pin 0 adj2 2679"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"lFD","fmla":"*/ ss a2 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"l2","fmla":"*/ lFD 1 2"},{"name":"l3","fmla":"+- th2 l2 0"},{"name":"rh","fmla":"+- hd2 0 th"},{"name":"rw","fmla":"+- wd2 0 th"},{"name":"dr","fmla":"+- rw 0 rh"},{"name":"maxr","fmla":"?: dr rh rw"},{"name":"ha","fmla":"at2 maxr l3"},{"name":"aA1","fmla":"+- 18600000 0 ha"},{"name":"aD1","fmla":"+- 18600000 ha 0"},{"name":"ta11","fmla":"cos rw aA1"},{"name":"ta12","fmla":"sin rh aA1"},{"name":"bA1","fmla":"at2 ta11 ta12"},{"name":"cta1","fmla":"cos rh bA1"},{"name":"sta1","fmla":"sin rw bA1"},{"name":"ma1","fmla":"mod cta1 sta1 0"},{"name":"na1","fmla":"*/ rw rh ma1"},{"name":"dxa1","fmla":"cos na1 bA1"},{"name":"dya1","fmla":"sin na1 bA1"},{"name":"xA1","fmla":"+- hc dxa1 0"},{"name":"yA1","fmla":"+- vc dya1 0"},{"name":"td11","fmla":"cos rw aD1"},{"name":"td12","fmla":"sin rh aD1"},{"name":"bD1","fmla":"at2 td11 td12"},{"name":"ctd1","fmla":"cos rh bD1"},{"name":"std1","fmla":"sin rw bD1"},{"name":"md1","fmla":"mod ctd1 std1 0"},{"name":"nd1","fmla":"*/ rw rh md1"},{"name":"dxd1","fmla":"cos nd1 bD1"},{"name":"dyd1","fmla":"sin nd1 bD1"},{"name":"xD1","fmla":"+- hc dxd1 0"},{"name":"yD1","fmla":"+- vc dyd1 0"},{"name":"xAD1","fmla":"+- xA1 0 xD1"},{"name":"yAD1","fmla":"+- yA1 0 yD1"},{"name":"lAD1","fmla":"mod xAD1 yAD1 0"},{"name":"a1","fmla":"at2 yAD1 xAD1"},{"name":"dxF1","fmla":"sin lFD a1"},{"name":"dyF1","fmla":"cos lFD a1"},{"name":"xF1","fmla":"+- xD1 dxF1 0"},{"name":"yF1","fmla":"+- yD1 dyF1 0"},{"name":"xE1","fmla":"+- xA1 0 dxF1"},{"name":"yE1","fmla":"+- yA1 0 dyF1"},{"name":"yC1t","fmla":"sin th a1"},{"name":"xC1t","fmla":"cos th a1"},{"name":"yC1","fmla":"+- yF1 yC1t 0"},{"name":"xC1","fmla":"+- xF1 0 xC1t"},{"name":"yB1","fmla":"+- yE1 yC1t 0"},{"name":"xB1","fmla":"+- xE1 0 xC1t"},{"name":"aA2","fmla":"+- 21000000 0 ha"},{"name":"aD2","fmla":"+- 21000000 ha 0"},{"name":"ta21","fmla":"cos rw aA2"},{"name":"ta22","fmla":"sin rh aA2"},{"name":"bA2","fmla":"at2 ta21 ta22"},{"name":"cta2","fmla":"cos rh bA2"},{"name":"sta2","fmla":"sin rw bA2"},{"name":"ma2","fmla":"mod cta2 sta2 0"},{"name":"na2","fmla":"*/ rw rh ma2"},{"name":"dxa2","fmla":"cos na2 bA2"},{"name":"dya2","fmla":"sin na2 bA2"},{"name":"xA2","fmla":"+- hc dxa2 0"},{"name":"yA2","fmla":"+- vc dya2 0"},{"name":"td21","fmla":"cos rw aD2"},{"name":"td22","fmla":"sin rh aD2"},{"name":"bD2","fmla":"at2 td21 td22"},{"name":"ctd2","fmla":"cos rh bD2"},{"name":"std2","fmla":"sin rw bD2"},{"name":"md2","fmla":"mod ctd2 std2 0"},{"name":"nd2","fmla":"*/ rw rh md2"},{"name":"dxd2","fmla":"cos nd2 bD2"},{"name":"dyd2","fmla":"sin nd2 bD2"},{"name":"xD2","fmla":"+- hc dxd2 0"},{"name":"yD2","fmla":"+- vc dyd2 0"},{"name":"xAD2","fmla":"+- xA2 0 xD2"},{"name":"yAD2","fmla":"+- yA2 0 yD2"},{"name":"lAD2","fmla":"mod xAD2 yAD2 0"},{"name":"a2","fmla":"at2 yAD2 xAD2"},{"name":"dxF2","fmla":"sin lFD a2"},{"name":"dyF2","fmla":"cos lFD a2"},{"name":"xF2","fmla":"+- xD2 dxF2 0"},{"name":"yF2","fmla":"+- yD2 dyF2 0"},{"name":"xE2","fmla":"+- xA2 0 dxF2"},{"name":"yE2","fmla":"+- yA2 0 dyF2"},{"name":"yC2t","fmla":"sin th a2"},{"name":"xC2t","fmla":"cos th a2"},{"name":"yC2","fmla":"+- yF2 yC2t 0"},{"name":"xC2","fmla":"+- xF2 0 xC2t"},{"name":"yB2","fmla":"+- yE2 yC2t 0"},{"name":"xB2","fmla":"+- xE2 0 xC2t"},{"name":"swAng1","fmla":"+- bA2 0 bD1"},{"name":"aA3","fmla":"+- 1800000 0 ha"},{"name":"aD3","fmla":"+- 1800000 ha 0"},{"name":"ta31","fmla":"cos rw aA3"},{"name":"ta32","fmla":"sin rh aA3"},{"name":"bA3","fmla":"at2 ta31 ta32"},{"name":"cta3","fmla":"cos rh bA3"},{"name":"sta3","fmla":"sin rw bA3"},{"name":"ma3","fmla":"mod cta3 sta3 0"},{"name":"na3","fmla":"*/ rw rh ma3"},{"name":"dxa3","fmla":"cos na3 bA3"},{"name":"dya3","fmla":"sin na3 bA3"},{"name":"xA3","fmla":"+- hc dxa3 0"},{"name":"yA3","fmla":"+- vc dya3 0"},{"name":"td31","fmla":"cos rw aD3"},{"name":"td32","fmla":"sin rh aD3"},{"name":"bD3","fmla":"at2 td31 td32"},{"name":"ctd3","fmla":"cos rh bD3"},{"name":"std3","fmla":"sin rw bD3"},{"name":"md3","fmla":"mod ctd3 std3 0"},{"name":"nd3","fmla":"*/ rw rh md3"},{"name":"dxd3","fmla":"cos nd3 bD3"},{"name":"dyd3","fmla":"sin nd3 bD3"},{"name":"xD3","fmla":"+- hc dxd3 0"},{"name":"yD3","fmla":"+- vc dyd3 0"},{"name":"xAD3","fmla":"+- xA3 0 xD3"},{"name":"yAD3","fmla":"+- yA3 0 yD3"},{"name":"lAD3","fmla":"mod xAD3 yAD3 0"},{"name":"a3","fmla":"at2 yAD3 xAD3"},{"name":"dxF3","fmla":"sin lFD a3"},{"name":"dyF3","fmla":"cos lFD a3"},{"name":"xF3","fmla":"+- xD3 dxF3 0"},{"name":"yF3","fmla":"+- yD3 dyF3 0"},{"name":"xE3","fmla":"+- xA3 0 dxF3"},{"name":"yE3","fmla":"+- yA3 0 dyF3"},{"name":"yC3t","fmla":"sin th a3"},{"name":"xC3t","fmla":"cos th a3"},{"name":"yC3","fmla":"+- yF3 yC3t 0"},{"name":"xC3","fmla":"+- xF3 0 xC3t"},{"name":"yB3","fmla":"+- yE3 yC3t 0"},{"name":"xB3","fmla":"+- xE3 0 xC3t"},{"name":"swAng2","fmla":"+- bA3 0 bD2"},{"name":"aA4","fmla":"+- 4200000 0 ha"},{"name":"aD4","fmla":"+- 4200000 ha 0"},{"name":"ta41","fmla":"cos rw aA4"},{"name":"ta42","fmla":"sin rh aA4"},{"name":"bA4","fmla":"at2 ta41 ta42"},{"name":"cta4","fmla":"cos rh bA4"},{"name":"sta4","fmla":"sin rw bA4"},{"name":"ma4","fmla":"mod cta4 sta4 0"},{"name":"na4","fmla":"*/ rw rh ma4"},{"name":"dxa4","fmla":"cos na4 bA4"},{"name":"dya4","fmla":"sin na4 bA4"},{"name":"xA4","fmla":"+- hc dxa4 0"},{"name":"yA4","fmla":"+- vc dya4 0"},{"name":"td41","fmla":"cos rw aD4"},{"name":"td42","fmla":"sin rh aD4"},{"name":"bD4","fmla":"at2 td41 td42"},{"name":"ctd4","fmla":"cos rh bD4"},{"name":"std4","fmla":"sin rw bD4"},{"name":"md4","fmla":"mod ctd4 std4 0"},{"name":"nd4","fmla":"*/ rw rh md4"},{"name":"dxd4","fmla":"cos nd4 bD4"},{"name":"dyd4","fmla":"sin nd4 bD4"},{"name":"xD4","fmla":"+- hc dxd4 0"},{"name":"yD4","fmla":"+- vc dyd4 0"},{"name":"xAD4","fmla":"+- xA4 0 xD4"},{"name":"yAD4","fmla":"+- yA4 0 yD4"},{"name":"lAD4","fmla":"mod xAD4 yAD4 0"},{"name":"a4","fmla":"at2 yAD4 xAD4"},{"name":"dxF4","fmla":"sin lFD a4"},{"name":"dyF4","fmla":"cos lFD a4"},{"name":"xF4","fmla":"+- xD4 dxF4 0"},{"name":"yF4","fmla":"+- yD4 dyF4 0"},{"name":"xE4","fmla":"+- xA4 0 dxF4"},{"name":"yE4","fmla":"+- yA4 0 dyF4"},{"name":"yC4t","fmla":"sin th a4"},{"name":"xC4t","fmla":"cos th a4"},{"name":"yC4","fmla":"+- yF4 yC4t 0"},{"name":"xC4","fmla":"+- xF4 0 xC4t"},{"name":"yB4","fmla":"+- yE4 yC4t 0"},{"name":"xB4","fmla":"+- xE4 0 xC4t"},{"name":"swAng3","fmla":"+- bA4 0 bD3"},{"name":"aA5","fmla":"+- 6600000 0 ha"},{"name":"aD5","fmla":"+- 6600000 ha 0"},{"name":"ta51","fmla":"cos rw aA5"},{"name":"ta52","fmla":"sin rh aA5"},{"name":"bA5","fmla":"at2 ta51 ta52"},{"name":"td51","fmla":"cos rw aD5"},{"name":"td52","fmla":"sin rh aD5"},{"name":"bD5","fmla":"at2 td51 td52"},{"name":"xD5","fmla":"+- w 0 xA4"},{"name":"xC5","fmla":"+- w 0 xB4"},{"name":"xB5","fmla":"+- w 0 xC4"},{"name":"swAng4","fmla":"+- bA5 0 bD4"},{"name":"aD6","fmla":"+- 9000000 ha 0"},{"name":"td61","fmla":"cos rw aD6"},{"name":"td62","fmla":"sin rh aD6"},{"name":"bD6","fmla":"at2 td61 td62"},{"name":"xD6","fmla":"+- w 0 xA3"},{"name":"xC6","fmla":"+- w 0 xB3"},{"name":"xB6","fmla":"+- w 0 xC3"},{"name":"aD7","fmla":"+- 11400000 ha 0"},{"name":"td71","fmla":"cos rw aD7"},{"name":"td72","fmla":"sin rh aD7"},{"name":"bD7","fmla":"at2 td71 td72"},{"name":"xD7","fmla":"+- w 0 xA2"},{"name":"xC7","fmla":"+- w 0 xB2"},{"name":"xB7","fmla":"+- w 0 xC2"},{"name":"aD8","fmla":"+- 13800000 ha 0"},{"name":"td81","fmla":"cos rw aD8"},{"name":"td82","fmla":"sin rh aD8"},{"name":"bD8","fmla":"at2 td81 td82"},{"name":"xA8","fmla":"+- w 0 xD1"},{"name":"xD8","fmla":"+- w 0 xA1"},{"name":"xC8","fmla":"+- w 0 xB1"},{"name":"xB8","fmla":"+- w 0 xC1"},{"name":"aA9","fmla":"+- 3cd4 0 ha"},{"name":"aD9","fmla":"+- 3cd4 ha 0"},{"name":"td91","fmla":"cos rw aD9"},{"name":"td92","fmla":"sin rh aD9"},{"name":"bD9","fmla":"at2 td91 td92"},{"name":"ctd9","fmla":"cos rh bD9"},{"name":"std9","fmla":"sin rw bD9"},{"name":"md9","fmla":"mod ctd9 std9 0"},{"name":"nd9","fmla":"*/ rw rh md9"},{"name":"dxd9","fmla":"cos nd9 bD9"},{"name":"dyd9","fmla":"sin nd9 bD9"},{"name":"xD9","fmla":"+- hc dxd9 0"},{"name":"yD9","fmla":"+- vc dyd9 0"},{"name":"ta91","fmla":"cos rw aA9"},{"name":"ta92","fmla":"sin rh aA9"},{"name":"bA9","fmla":"at2 ta91 ta92"},{"name":"xA9","fmla":"+- hc 0 dxd9"},{"name":"xF9","fmla":"+- xD9 0 lFD"},{"name":"xE9","fmla":"+- xA9 lFD 0"},{"name":"yC9","fmla":"+- yD9 0 th"},{"name":"swAng5","fmla":"+- bA9 0 bD8"},{"name":"xCxn1","fmla":"+/ xB1 xC1 2"},{"name":"yCxn1","fmla":"+/ yB1 yC1 2"},{"name":"xCxn2","fmla":"+/ xB2 xC2 2"},{"name":"yCxn2","fmla":"+/ yB2 yC2 2"},{"name":"xCxn3","fmla":"+/ xB3 xC3 2"},{"name":"yCxn3","fmla":"+/ yB3 yC3 2"},{"name":"xCxn4","fmla":"+/ xB4 xC4 2"},{"name":"yCxn4","fmla":"+/ yB4 yC4 2"},{"name":"xCxn5","fmla":"+/ r 0 xCxn4"},{"name":"xCxn6","fmla":"+/ r 0 xCxn3"},{"name":"xCxn7","fmla":"+/ r 0 xCxn2"},{"name":"xCxn8","fmla":"+/ r 0 xCxn1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xA1","y":"yA1"}]},{"c":"L","pts":[{"x":"xB1","y":"yB1"}]},{"c":"L","pts":[{"x":"xC1","y":"yC1"}]},{"c":"L","pts":[{"x":"xD1","y":"yD1"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD1","swAng":"swAng1"},{"c":"L","pts":[{"x":"xB2","y":"yB2"}]},{"c":"L","pts":[{"x":"xC2","y":"yC2"}]},{"c":"L","pts":[{"x":"xD2","y":"yD2"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD2","swAng":"swAng2"},{"c":"L","pts":[{"x":"xB3","y":"yB3"}]},{"c":"L","pts":[{"x":"xC3","y":"yC3"}]},{"c":"L","pts":[{"x":"xD3","y":"yD3"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD3","swAng":"swAng3"},{"c":"L","pts":[{"x":"xB4","y":"yB4"}]},{"c":"L","pts":[{"x":"xC4","y":"yC4"}]},{"c":"L","pts":[{"x":"xD4","y":"yD4"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD4","swAng":"swAng4"},{"c":"L","pts":[{"x":"xB5","y":"yC4"}]},{"c":"L","pts":[{"x":"xC5","y":"yB4"}]},{"c":"L","pts":[{"x":"xD5","y":"yA4"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD5","swAng":"swAng3"},{"c":"L","pts":[{"x":"xB6","y":"yC3"}]},{"c":"L","pts":[{"x":"xC6","y":"yB3"}]},{"c":"L","pts":[{"x":"xD6","y":"yA3"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD6","swAng":"swAng2"},{"c":"L","pts":[{"x":"xB7","y":"yC2"}]},{"c":"L","pts":[{"x":"xC7","y":"yB2"}]},{"c":"L","pts":[{"x":"xD7","y":"yA2"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD7","swAng":"swAng1"},{"c":"L","pts":[{"x":"xB8","y":"yC1"}]},{"c":"L","pts":[{"x":"xC8","y":"yB1"}]},{"c":"L","pts":[{"x":"xD8","y":"yA1"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD8","swAng":"swAng5"},{"c":"L","pts":[{"x":"xE9","y":"yC9"}]},{"c":"L","pts":[{"x":"xF9","y":"yC9"}]},{"c":"L","pts":[{"x":"xD9","y":"yD9"}]},{"c":"A","wR":"rw","hR":"rh","stAng":"bD9","swAng":"swAng5"},{"c":"Z"}]}]},"halfFrame":{"av":[{"name":"adj1","fmla":"val 33333"},{"name":"adj2","fmla":"val 33333"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"x1","fmla":"*/ ss a2 100000"},{"name":"g1","fmla":"*/ h x1 w"},{"name":"g2","fmla":"+- h 0 g1"},{"name":"maxAdj1","fmla":"*/ 100000 g2 ss"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"y1","fmla":"*/ ss a1 100000"},{"name":"dx2","fmla":"*/ y1 w h"},{"name":"x2","fmla":"+- r 0 dx2"},{"name":"dy2","fmla":"*/ x1 h w"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"cx1","fmla":"*/ x1 1 2"},{"name":"cy1","fmla":"+/ y2 b 2"},{"name":"cx2","fmla":"+/ x2 r 2"},{"name":"cy2","fmla":"*/ y1 1 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"heart":{"gd":[{"name":"dx1","fmla":"*/ w 49 48"},{"name":"dx2","fmla":"*/ w 10 48"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- t 0 hd3"},{"name":"il","fmla":"*/ w 1 6"},{"name":"ir","fmla":"*/ w 5 6"},{"name":"ib","fmla":"*/ h 2 3"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"hc","y":"hd4"}]},{"c":"C","pts":[{"x":"x3","y":"y1"},{"x":"x4","y":"hd4"},{"x":"hc","y":"b"}]},{"c":"C","pts":[{"x":"x1","y":"hd4"},{"x":"x2","y":"y1"},{"x":"hc","y":"hd4"}]},{"c":"Z"}]}]},"heptagon":{"av":[{"name":"hf","fmla":"val 102572"},{"name":"vf","fmla":"val 105210"}],"gd":[{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"svc","fmla":"*/ vc  vf 100000"},{"name":"dx1","fmla":"*/ swd2 97493 100000"},{"name":"dx2","fmla":"*/ swd2 78183 100000"},{"name":"dx3","fmla":"*/ swd2 43388 100000"},{"name":"dy1","fmla":"*/ shd2 62349 100000"},{"name":"dy2","fmla":"*/ shd2 22252 100000"},{"name":"dy3","fmla":"*/ shd2 90097 100000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc dx3 0"},{"name":"x5","fmla":"+- hc dx2 0"},{"name":"x6","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- svc 0 dy1"},{"name":"y2","fmla":"+- svc dy2 0"},{"name":"y3","fmla":"+- svc dy3 0"},{"name":"ib","fmla":"+- b 0 y1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"Z"}]}]},"hexagon":{"av":[{"name":"adj","fmla":"val 25000"},{"name":"vf","fmla":"val 115470"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 w ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"dy1","fmla":"sin shd2 3600000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"q1","fmla":"*/ maxAdj -1 2"},{"name":"q2","fmla":"+- a q1 0"},{"name":"q3","fmla":"?: q2 4 2"},{"name":"q4","fmla":"?: q2 3 2"},{"name":"q5","fmla":"?: q2 q1 0"},{"name":"q6","fmla":"+/ a q5 q1"},{"name":"q7","fmla":"*/ q6 q4 -1"},{"name":"q8","fmla":"+- q3 q7 0"},{"name":"il","fmla":"*/ w q8 24"},{"name":"it","fmla":"*/ h q8 24"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 it"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"}]}]},"homePlate":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"maxAdj","fmla":"*/ 100000 w ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"dx1","fmla":"*/ ss a 100000"},{"name":"x1","fmla":"+- r 0 dx1"},{"name":"ir","fmla":"+/ x1 r 2"},{"name":"x2","fmla":"*/ x1 1 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"horizontalScroll":{"av":[{"name":"adj","fmla":"val 12500"}],"gd":[{"name":"a","fmla":"pin 0 adj 25000"},{"name":"ch","fmla":"*/ ss a 100000"},{"name":"ch2","fmla":"*/ ch 1 2"},{"name":"ch4","fmla":"*/ ch 1 4"},{"name":"y3","fmla":"+- ch ch2 0"},{"name":"y4","fmla":"+- ch ch 0"},{"name":"y6","fmla":"+- b 0 ch"},{"name":"y7","fmla":"+- b 0 ch2"},{"name":"y5","fmla":"+- y6 0 ch2"},{"name":"x3","fmla":"+- r 0 ch"},{"name":"x4","fmla":"+- r 0 ch2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x4","y":"ch2"}]},{"c":"A","wR":"ch4","hR":"ch4","stAng":"0","swAng":"cd2"},{"c":"L","pts":[{"x":"x3","y":"ch"}]},{"c":"L","pts":[{"x":"ch2","y":"ch"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"l","y":"y7"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd2","swAng":"-10800000"},{"c":"L","pts":[{"x":"ch","y":"y6"}]},{"c":"L","pts":[{"x":"x4","y":"y6"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"Z"},{"c":"M","pts":[{"x":"ch2","y":"y4"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"0","swAng":"-10800000"},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"ch2","y":"y4"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"0","swAng":"-10800000"},{"c":"Z"},{"c":"M","pts":[{"x":"x4","y":"ch"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-16200000"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd2","swAng":"-10800000"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"y3"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"ch"}]},{"c":"L","pts":[{"x":"x3","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd2","swAng":"cd2"},{"c":"L","pts":[{"x":"r","y":"y5"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"ch","y":"y6"}]},{"c":"L","pts":[{"x":"ch","y":"y7"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd2"},{"c":"Z"},{"c":"M","pts":[{"x":"x3","y":"ch"}]},{"c":"L","pts":[{"x":"x4","y":"ch"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"M","pts":[{"x":"x4","y":"ch"}]},{"c":"L","pts":[{"x":"x4","y":"ch2"}]},{"c":"A","wR":"ch4","hR":"ch4","stAng":"0","swAng":"cd2"},{"c":"M","pts":[{"x":"ch2","y":"y4"}]},{"c":"L","pts":[{"x":"ch2","y":"y3"}]},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd2","swAng":"cd2"},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd2"},{"c":"M","pts":[{"x":"ch","y":"y3"}]},{"c":"L","pts":[{"x":"ch","y":"y6"}]}]}]},"irregularSeal1":{"gd":[{"name":"x5","fmla":"*/ w 4627 21600"},{"name":"x12","fmla":"*/ w 8485 21600"},{"name":"x21","fmla":"*/ w 16702 21600"},{"name":"x24","fmla":"*/ w 14522 21600"},{"name":"y3","fmla":"*/ h 6320 21600"},{"name":"y6","fmla":"*/ h 8615 21600"},{"name":"y9","fmla":"*/ h 13937 21600"},{"name":"y18","fmla":"*/ h 13290 21600"}],"paths":[{"w":21600,"h":21600,"cmds":[{"c":"M","pts":[{"x":"10800","y":"5800"}]},{"c":"L","pts":[{"x":"14522","y":"0"}]},{"c":"L","pts":[{"x":"14155","y":"5325"}]},{"c":"L","pts":[{"x":"18380","y":"4457"}]},{"c":"L","pts":[{"x":"16702","y":"7315"}]},{"c":"L","pts":[{"x":"21097","y":"8137"}]},{"c":"L","pts":[{"x":"17607","y":"10475"}]},{"c":"L","pts":[{"x":"21600","y":"13290"}]},{"c":"L","pts":[{"x":"16837","y":"12942"}]},{"c":"L","pts":[{"x":"18145","y":"18095"}]},{"c":"L","pts":[{"x":"14020","y":"14457"}]},{"c":"L","pts":[{"x":"13247","y":"19737"}]},{"c":"L","pts":[{"x":"10532","y":"14935"}]},{"c":"L","pts":[{"x":"8485","y":"21600"}]},{"c":"L","pts":[{"x":"7715","y":"15627"}]},{"c":"L","pts":[{"x":"4762","y":"17617"}]},{"c":"L","pts":[{"x":"5667","y":"13937"}]},{"c":"L","pts":[{"x":"135","y":"14587"}]},{"c":"L","pts":[{"x":"3722","y":"11775"}]},{"c":"L","pts":[{"x":"0","y":"8615"}]},{"c":"L","pts":[{"x":"4627","y":"7617"}]},{"c":"L","pts":[{"x":"370","y":"2295"}]},{"c":"L","pts":[{"x":"7312","y":"6320"}]},{"c":"L","pts":[{"x":"8352","y":"2295"}]},{"c":"Z"}]}]},"irregularSeal2":{"gd":[{"name":"x2","fmla":"*/ w 9722 21600"},{"name":"x5","fmla":"*/ w 5372 21600"},{"name":"x16","fmla":"*/ w 11612 21600"},{"name":"x19","fmla":"*/ w 14640 21600"},{"name":"y2","fmla":"*/ h 1887 21600"},{"name":"y3","fmla":"*/ h 6382 21600"},{"name":"y8","fmla":"*/ h 12877 21600"},{"name":"y14","fmla":"*/ h 19712 21600"},{"name":"y16","fmla":"*/ h 18842 21600"},{"name":"y17","fmla":"*/ h 15935 21600"},{"name":"y24","fmla":"*/ h 6645 21600"}],"paths":[{"w":21600,"h":21600,"cmds":[{"c":"M","pts":[{"x":"11462","y":"4342"}]},{"c":"L","pts":[{"x":"14790","y":"0"}]},{"c":"L","pts":[{"x":"14525","y":"5777"}]},{"c":"L","pts":[{"x":"18007","y":"3172"}]},{"c":"L","pts":[{"x":"16380","y":"6532"}]},{"c":"L","pts":[{"x":"21600","y":"6645"}]},{"c":"L","pts":[{"x":"16985","y":"9402"}]},{"c":"L","pts":[{"x":"18270","y":"11290"}]},{"c":"L","pts":[{"x":"16380","y":"12310"}]},{"c":"L","pts":[{"x":"18877","y":"15632"}]},{"c":"L","pts":[{"x":"14640","y":"14350"}]},{"c":"L","pts":[{"x":"14942","y":"17370"}]},{"c":"L","pts":[{"x":"12180","y":"15935"}]},{"c":"L","pts":[{"x":"11612","y":"18842"}]},{"c":"L","pts":[{"x":"9872","y":"17370"}]},{"c":"L","pts":[{"x":"8700","y":"19712"}]},{"c":"L","pts":[{"x":"7527","y":"18125"}]},{"c":"L","pts":[{"x":"4917","y":"21600"}]},{"c":"L","pts":[{"x":"4805","y":"18240"}]},{"c":"L","pts":[{"x":"1285","y":"17825"}]},{"c":"L","pts":[{"x":"3330","y":"15370"}]},{"c":"L","pts":[{"x":"0","y":"12877"}]},{"c":"L","pts":[{"x":"3935","y":"11592"}]},{"c":"L","pts":[{"x":"1172","y":"8270"}]},{"c":"L","pts":[{"x":"5372","y":"7817"}]},{"c":"L","pts":[{"x":"4502","y":"3625"}]},{"c":"L","pts":[{"x":"8550","y":"6382"}]},{"c":"L","pts":[{"x":"9722","y":"1887"}]},{"c":"Z"}]}]},"leftArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 w ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- l dx2 0"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"dx1","fmla":"*/ y1 dx2 hd2"},{"name":"x1","fmla":"+- x2  0 dx1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"Z"}]}]},"leftArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 64977"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 100000 w ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss w"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dy1","fmla":"*/ ss a2 100000"},{"name":"dy2","fmla":"*/ ss a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"x1","fmla":"*/ ss a3 100000"},{"name":"dx2","fmla":"*/ w a4 100000"},{"name":"x2","fmla":"+- r 0 dx2"},{"name":"x3","fmla":"+/ x2 r 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"Z"}]}]},"leftBrace":{"av":[{"name":"adj1","fmla":"val 8333"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 100000"},{"name":"q1","fmla":"+- 100000 0 a2"},{"name":"q2","fmla":"min q1 a2"},{"name":"q3","fmla":"*/ q2 1 2"},{"name":"maxAdj1","fmla":"*/ q3 h ss"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"y1","fmla":"*/ ss a1 100000"},{"name":"y3","fmla":"*/ h a2 100000"},{"name":"y4","fmla":"+- y3 y1 0"},{"name":"dx1","fmla":"cos wd2 2700000"},{"name":"dy1","fmla":"sin y1 2700000"},{"name":"il","fmla":"+- r 0 dx1"},{"name":"it","fmla":"+- y1 0 dy1"},{"name":"ib","fmla":"+- b dy1 y1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"hc","y":"y4"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"-5400000"},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"y1"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"hc","y":"y4"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"-5400000"},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"y1"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"cd4"}]}]},"leftBracket":{"av":[{"name":"adj","fmla":"val 8333"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 h ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"y1","fmla":"*/ ss a 100000"},{"name":"y2","fmla":"+- b 0 y1"},{"name":"dx1","fmla":"cos w 2700000"},{"name":"dy1","fmla":"sin y1 2700000"},{"name":"il","fmla":"+- r 0 dx1"},{"name":"it","fmla":"+- y1 0 dy1"},{"name":"ib","fmla":"+- b dy1 y1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"A","wR":"w","hR":"y1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"w","hR":"y1","stAng":"cd2","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"A","wR":"w","hR":"y1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"w","hR":"y1","stAng":"cd2","swAng":"cd4"}]}]},"leftCircularArrow":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val -1142319"},{"name":"adj3","fmla":"val 1142319"},{"name":"adj4","fmla":"val 10800000"},{"name":"adj5","fmla":"val 12500"}],"gd":[{"name":"a5","fmla":"pin 0 adj5 25000"},{"name":"maxAdj1","fmla":"*/ a5 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"enAng","fmla":"pin 1 adj3 21599999"},{"name":"stAng","fmla":"pin 0 adj4 21599999"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"thh","fmla":"*/ ss a5 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"rw1","fmla":"+- wd2 th2 thh"},{"name":"rh1","fmla":"+- hd2 th2 thh"},{"name":"rw2","fmla":"+- rw1 0 th"},{"name":"rh2","fmla":"+- rh1 0 th"},{"name":"rw3","fmla":"+- rw2 th2 0"},{"name":"rh3","fmla":"+- rh2 th2 0"},{"name":"wtH","fmla":"sin rw3 enAng"},{"name":"htH","fmla":"cos rh3 enAng"},{"name":"dxH","fmla":"cat2 rw3 htH wtH"},{"name":"dyH","fmla":"sat2 rh3 htH wtH"},{"name":"xH","fmla":"+- hc dxH 0"},{"name":"yH","fmla":"+- vc dyH 0"},{"name":"rI","fmla":"min rw2 rh2"},{"name":"u1","fmla":"*/ dxH dxH 1"},{"name":"u2","fmla":"*/ dyH dyH 1"},{"name":"u3","fmla":"*/ rI rI 1"},{"name":"u4","fmla":"+- u1 0 u3"},{"name":"u5","fmla":"+- u2 0 u3"},{"name":"u6","fmla":"*/ u4 u5 u1"},{"name":"u7","fmla":"*/ u6 1 u2"},{"name":"u8","fmla":"+- 1 0 u7"},{"name":"u9","fmla":"sqrt u8"},{"name":"u10","fmla":"*/ u4 1 dxH"},{"name":"u11","fmla":"*/ u10 1 dyH"},{"name":"u12","fmla":"+/ 1 u9 u11"},{"name":"u13","fmla":"at2 1 u12"},{"name":"u14","fmla":"+- u13 21600000 0"},{"name":"u15","fmla":"?: u13 u13 u14"},{"name":"u16","fmla":"+- u15 0 enAng"},{"name":"u17","fmla":"+- u16 21600000 0"},{"name":"u18","fmla":"?: u16 u16 u17"},{"name":"u19","fmla":"+- u18 0 cd2"},{"name":"u20","fmla":"+- u18 0 21600000"},{"name":"u21","fmla":"?: u19 u20 u18"},{"name":"u22","fmla":"abs u21"},{"name":"minAng","fmla":"*/ u22 -1 1"},{"name":"u23","fmla":"abs adj2"},{"name":"a2","fmla":"*/ u23 -1 1"},{"name":"aAng","fmla":"pin minAng a2 0"},{"name":"ptAng","fmla":"+- enAng aAng 0"},{"name":"wtA","fmla":"sin rw3 ptAng"},{"name":"htA","fmla":"cos rh3 ptAng"},{"name":"dxA","fmla":"cat2 rw3 htA wtA"},{"name":"dyA","fmla":"sat2 rh3 htA wtA"},{"name":"xA","fmla":"+- hc dxA 0"},{"name":"yA","fmla":"+- vc dyA 0"},{"name":"wtE","fmla":"sin rw1 stAng"},{"name":"htE","fmla":"cos rh1 stAng"},{"name":"dxE","fmla":"cat2 rw1 htE wtE"},{"name":"dyE","fmla":"sat2 rh1 htE wtE"},{"name":"xE","fmla":"+- hc dxE 0"},{"name":"yE","fmla":"+- vc dyE 0"},{"name":"wtD","fmla":"sin rw2 stAng"},{"name":"htD","fmla":"cos rh2 stAng"},{"name":"dxD","fmla":"cat2 rw2 htD wtD"},{"name":"dyD","fmla":"sat2 rh2 htD wtD"},{"name":"xD","fmla":"+- hc dxD 0"},{"name":"yD","fmla":"+- vc dyD 0"},{"name":"dxG","fmla":"cos thh ptAng"},{"name":"dyG","fmla":"sin thh ptAng"},{"name":"xG","fmla":"+- xH dxG 0"},{"name":"yG","fmla":"+- yH dyG 0"},{"name":"dxB","fmla":"cos thh ptAng"},{"name":"dyB","fmla":"sin thh ptAng"},{"name":"xB","fmla":"+- xH 0 dxB 0"},{"name":"yB","fmla":"+- yH 0 dyB 0"},{"name":"sx1","fmla":"+- xB 0 hc"},{"name":"sy1","fmla":"+- yB 0 vc"},{"name":"sx2","fmla":"+- xG 0 hc"},{"name":"sy2","fmla":"+- yG 0 vc"},{"name":"rO","fmla":"min rw1 rh1"},{"name":"x1O","fmla":"*/ sx1 rO rw1"},{"name":"y1O","fmla":"*/ sy1 rO rh1"},{"name":"x2O","fmla":"*/ sx2 rO rw1"},{"name":"y2O","fmla":"*/ sy2 rO rh1"},{"name":"dxO","fmla":"+- x2O 0 x1O"},{"name":"dyO","fmla":"+- y2O 0 y1O"},{"name":"dO","fmla":"mod dxO dyO 0"},{"name":"q1","fmla":"*/ x1O y2O 1"},{"name":"q2","fmla":"*/ x2O y1O 1"},{"name":"DO","fmla":"+- q1 0 q2"},{"name":"q3","fmla":"*/ rO rO 1"},{"name":"q4","fmla":"*/ dO dO 1"},{"name":"q5","fmla":"*/ q3 q4 1"},{"name":"q6","fmla":"*/ DO DO 1"},{"name":"q7","fmla":"+- q5 0 q6"},{"name":"q8","fmla":"max q7 0"},{"name":"sdelO","fmla":"sqrt q8"},{"name":"ndyO","fmla":"*/ dyO -1 1"},{"name":"sdyO","fmla":"?: ndyO -1 1"},{"name":"q9","fmla":"*/ sdyO dxO 1"},{"name":"q10","fmla":"*/ q9 sdelO 1"},{"name":"q11","fmla":"*/ DO dyO 1"},{"name":"dxF1","fmla":"+/ q11 q10 q4"},{"name":"q12","fmla":"+- q11 0 q10"},{"name":"dxF2","fmla":"*/ q12 1 q4"},{"name":"adyO","fmla":"abs dyO"},{"name":"q13","fmla":"*/ adyO sdelO 1"},{"name":"q14","fmla":"*/ DO dxO -1"},{"name":"dyF1","fmla":"+/ q14 q13 q4"},{"name":"q15","fmla":"+- q14 0 q13"},{"name":"dyF2","fmla":"*/ q15 1 q4"},{"name":"q16","fmla":"+- x2O 0 dxF1"},{"name":"q17","fmla":"+- x2O 0 dxF2"},{"name":"q18","fmla":"+- y2O 0 dyF1"},{"name":"q19","fmla":"+- y2O 0 dyF2"},{"name":"q20","fmla":"mod q16 q18 0"},{"name":"q21","fmla":"mod q17 q19 0"},{"name":"q22","fmla":"+- q21 0 q20"},{"name":"dxF","fmla":"?: q22 dxF1 dxF2"},{"name":"dyF","fmla":"?: q22 dyF1 dyF2"},{"name":"sdxF","fmla":"*/ dxF rw1 rO"},{"name":"sdyF","fmla":"*/ dyF rh1 rO"},{"name":"xF","fmla":"+- hc sdxF 0"},{"name":"yF","fmla":"+- vc sdyF 0"},{"name":"x1I","fmla":"*/ sx1 rI rw2"},{"name":"y1I","fmla":"*/ sy1 rI rh2"},{"name":"x2I","fmla":"*/ sx2 rI rw2"},{"name":"y2I","fmla":"*/ sy2 rI rh2"},{"name":"dxI","fmla":"+- x2I 0 x1I"},{"name":"dyI","fmla":"+- y2I 0 y1I"},{"name":"dI","fmla":"mod dxI dyI 0"},{"name":"v1","fmla":"*/ x1I y2I 1"},{"name":"v2","fmla":"*/ x2I y1I 1"},{"name":"DI","fmla":"+- v1 0 v2"},{"name":"v3","fmla":"*/ rI rI 1"},{"name":"v4","fmla":"*/ dI dI 1"},{"name":"v5","fmla":"*/ v3 v4 1"},{"name":"v6","fmla":"*/ DI DI 1"},{"name":"v7","fmla":"+- v5 0 v6"},{"name":"v8","fmla":"max v7 0"},{"name":"sdelI","fmla":"sqrt v8"},{"name":"v9","fmla":"*/ sdyO dxI 1"},{"name":"v10","fmla":"*/ v9 sdelI 1"},{"name":"v11","fmla":"*/ DI dyI 1"},{"name":"dxC1","fmla":"+/ v11 v10 v4"},{"name":"v12","fmla":"+- v11 0 v10"},{"name":"dxC2","fmla":"*/ v12 1 v4"},{"name":"adyI","fmla":"abs dyI"},{"name":"v13","fmla":"*/ adyI sdelI 1"},{"name":"v14","fmla":"*/ DI dxI -1"},{"name":"dyC1","fmla":"+/ v14 v13 v4"},{"name":"v15","fmla":"+- v14 0 v13"},{"name":"dyC2","fmla":"*/ v15 1 v4"},{"name":"v16","fmla":"+- x1I 0 dxC1"},{"name":"v17","fmla":"+- x1I 0 dxC2"},{"name":"v18","fmla":"+- y1I 0 dyC1"},{"name":"v19","fmla":"+- y1I 0 dyC2"},{"name":"v20","fmla":"mod v16 v18 0"},{"name":"v21","fmla":"mod v17 v19 0"},{"name":"v22","fmla":"+- v21 0 v20"},{"name":"dxC","fmla":"?: v22 dxC1 dxC2"},{"name":"dyC","fmla":"?: v22 dyC1 dyC2"},{"name":"sdxC","fmla":"*/ dxC rw2 rI"},{"name":"sdyC","fmla":"*/ dyC rh2 rI"},{"name":"xC","fmla":"+- hc sdxC 0"},{"name":"yC","fmla":"+- vc sdyC 0"},{"name":"ist0","fmla":"at2 sdxC sdyC"},{"name":"ist1","fmla":"+- ist0 21600000 0"},{"name":"istAng0","fmla":"?: ist0 ist0 ist1"},{"name":"isw1","fmla":"+- stAng 0 istAng0"},{"name":"isw2","fmla":"+- isw1 21600000 0"},{"name":"iswAng0","fmla":"?: isw1 isw1 isw2"},{"name":"istAng","fmla":"+- istAng0 iswAng0 0"},{"name":"iswAng","fmla":"+- 0 0 iswAng0"},{"name":"p1","fmla":"+- xF 0 xC"},{"name":"p2","fmla":"+- yF 0 yC"},{"name":"p3","fmla":"mod p1 p2 0"},{"name":"p4","fmla":"*/ p3 1 2"},{"name":"p5","fmla":"+- p4 0 thh"},{"name":"xGp","fmla":"?: p5 xF xG"},{"name":"yGp","fmla":"?: p5 yF yG"},{"name":"xBp","fmla":"?: p5 xC xB"},{"name":"yBp","fmla":"?: p5 yC yB"},{"name":"en0","fmla":"at2 sdxF sdyF"},{"name":"en1","fmla":"+- en0 21600000 0"},{"name":"en2","fmla":"?: en0 en0 en1"},{"name":"sw0","fmla":"+- en2 0 stAng"},{"name":"sw1","fmla":"+- sw0 0 21600000"},{"name":"swAng","fmla":"?: sw0 sw1 sw0"},{"name":"stAng0","fmla":"+- stAng swAng 0"},{"name":"swAng0","fmla":"+- 0 0 swAng"},{"name":"wtI","fmla":"sin rw3 stAng"},{"name":"htI","fmla":"cos rh3 stAng"},{"name":"dxI","fmla":"cat2 rw3 htI wtI"},{"name":"dyI","fmla":"sat2 rh3 htI wtI"},{"name":"xI","fmla":"+- hc dxI 0"},{"name":"yI","fmla":"+- vc dyI 0"},{"name":"aI","fmla":"+- stAng cd4 0"},{"name":"aA","fmla":"+- ptAng 0 cd4"},{"name":"aB","fmla":"+- ptAng cd2 0"},{"name":"idx","fmla":"cos rw1 2700000"},{"name":"idy","fmla":"sin rh1 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xE","y":"yE"}]},{"c":"L","pts":[{"x":"xD","y":"yD"}]},{"c":"A","wR":"rw2","hR":"rh2","stAng":"istAng","swAng":"iswAng"},{"c":"L","pts":[{"x":"xBp","y":"yBp"}]},{"c":"L","pts":[{"x":"xA","y":"yA"}]},{"c":"L","pts":[{"x":"xGp","y":"yGp"}]},{"c":"L","pts":[{"x":"xF","y":"yF"}]},{"c":"A","wR":"rw1","hR":"rh1","stAng":"stAng0","swAng":"swAng0"},{"c":"Z"}]}]},"leftRightArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"x2","fmla":"*/ ss a2 100000"},{"name":"x3","fmla":"+- r 0 x2"},{"name":"dy","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- vc 0 dy"},{"name":"y2","fmla":"+- vc dy 0"},{"name":"dx1","fmla":"*/ y1 x2 hd2"},{"name":"x1","fmla":"+- x2 0 dx1"},{"name":"x4","fmla":"+- x3 dx1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"Z"}]}]},"leftRightArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 48123"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 50000 w ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss wd2"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dy1","fmla":"*/ ss a2 100000"},{"name":"dy2","fmla":"*/ ss a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"x1","fmla":"*/ ss a3 100000"},{"name":"x4","fmla":"+- r 0 x1"},{"name":"dx2","fmla":"*/ w a4 200000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"Z"}]}]},"leftRightCircularArrow":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val 1142319"},{"name":"adj3","fmla":"val 20457681"},{"name":"adj4","fmla":"val 11942319"},{"name":"adj5","fmla":"val 12500"}],"gd":[{"name":"a5","fmla":"pin 0 adj5 25000"},{"name":"maxAdj1","fmla":"*/ a5 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"enAng","fmla":"pin 1 adj3 21599999"},{"name":"stAng","fmla":"pin 0 adj4 21599999"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"thh","fmla":"*/ ss a5 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"rw1","fmla":"+- wd2 th2 thh"},{"name":"rh1","fmla":"+- hd2 th2 thh"},{"name":"rw2","fmla":"+- rw1 0 th"},{"name":"rh2","fmla":"+- rh1 0 th"},{"name":"rw3","fmla":"+- rw2 th2 0"},{"name":"rh3","fmla":"+- rh2 th2 0"},{"name":"wtH","fmla":"sin rw3 enAng"},{"name":"htH","fmla":"cos rh3 enAng"},{"name":"dxH","fmla":"cat2 rw3 htH wtH"},{"name":"dyH","fmla":"sat2 rh3 htH wtH"},{"name":"xH","fmla":"+- hc dxH 0"},{"name":"yH","fmla":"+- vc dyH 0"},{"name":"rI","fmla":"min rw2 rh2"},{"name":"u1","fmla":"*/ dxH dxH 1"},{"name":"u2","fmla":"*/ dyH dyH 1"},{"name":"u3","fmla":"*/ rI rI 1"},{"name":"u4","fmla":"+- u1 0 u3"},{"name":"u5","fmla":"+- u2 0 u3"},{"name":"u6","fmla":"*/ u4 u5 u1"},{"name":"u7","fmla":"*/ u6 1 u2"},{"name":"u8","fmla":"+- 1 0 u7"},{"name":"u9","fmla":"sqrt u8"},{"name":"u10","fmla":"*/ u4 1 dxH"},{"name":"u11","fmla":"*/ u10 1 dyH"},{"name":"u12","fmla":"+/ 1 u9 u11"},{"name":"u13","fmla":"at2 1 u12"},{"name":"u14","fmla":"+- u13 21600000 0"},{"name":"u15","fmla":"?: u13 u13 u14"},{"name":"u16","fmla":"+- u15 0 enAng"},{"name":"u17","fmla":"+- u16 21600000 0"},{"name":"u18","fmla":"?: u16 u16 u17"},{"name":"u19","fmla":"+- u18 0 cd2"},{"name":"u20","fmla":"+- u18 0 21600000"},{"name":"u21","fmla":"?: u19 u20 u18"},{"name":"maxAng","fmla":"abs u21"},{"name":"aAng","fmla":"pin 0 adj2 maxAng"},{"name":"ptAng","fmla":"+- enAng aAng 0"},{"name":"wtA","fmla":"sin rw3 ptAng"},{"name":"htA","fmla":"cos rh3 ptAng"},{"name":"dxA","fmla":"cat2 rw3 htA wtA"},{"name":"dyA","fmla":"sat2 rh3 htA wtA"},{"name":"xA","fmla":"+- hc dxA 0"},{"name":"yA","fmla":"+- vc dyA 0"},{"name":"dxG","fmla":"cos thh ptAng"},{"name":"dyG","fmla":"sin thh ptAng"},{"name":"xG","fmla":"+- xH dxG 0"},{"name":"yG","fmla":"+- yH dyG 0"},{"name":"dxB","fmla":"cos thh ptAng"},{"name":"dyB","fmla":"sin thh ptAng"},{"name":"xB","fmla":"+- xH 0 dxB 0"},{"name":"yB","fmla":"+- yH 0 dyB 0"},{"name":"sx1","fmla":"+- xB 0 hc"},{"name":"sy1","fmla":"+- yB 0 vc"},{"name":"sx2","fmla":"+- xG 0 hc"},{"name":"sy2","fmla":"+- yG 0 vc"},{"name":"rO","fmla":"min rw1 rh1"},{"name":"x1O","fmla":"*/ sx1 rO rw1"},{"name":"y1O","fmla":"*/ sy1 rO rh1"},{"name":"x2O","fmla":"*/ sx2 rO rw1"},{"name":"y2O","fmla":"*/ sy2 rO rh1"},{"name":"dxO","fmla":"+- x2O 0 x1O"},{"name":"dyO","fmla":"+- y2O 0 y1O"},{"name":"dO","fmla":"mod dxO dyO 0"},{"name":"q1","fmla":"*/ x1O y2O 1"},{"name":"q2","fmla":"*/ x2O y1O 1"},{"name":"DO","fmla":"+- q1 0 q2"},{"name":"q3","fmla":"*/ rO rO 1"},{"name":"q4","fmla":"*/ dO dO 1"},{"name":"q5","fmla":"*/ q3 q4 1"},{"name":"q6","fmla":"*/ DO DO 1"},{"name":"q7","fmla":"+- q5 0 q6"},{"name":"q8","fmla":"max q7 0"},{"name":"sdelO","fmla":"sqrt q8"},{"name":"ndyO","fmla":"*/ dyO -1 1"},{"name":"sdyO","fmla":"?: ndyO -1 1"},{"name":"q9","fmla":"*/ sdyO dxO 1"},{"name":"q10","fmla":"*/ q9 sdelO 1"},{"name":"q11","fmla":"*/ DO dyO 1"},{"name":"dxF1","fmla":"+/ q11 q10 q4"},{"name":"q12","fmla":"+- q11 0 q10"},{"name":"dxF2","fmla":"*/ q12 1 q4"},{"name":"adyO","fmla":"abs dyO"},{"name":"q13","fmla":"*/ adyO sdelO 1"},{"name":"q14","fmla":"*/ DO dxO -1"},{"name":"dyF1","fmla":"+/ q14 q13 q4"},{"name":"q15","fmla":"+- q14 0 q13"},{"name":"dyF2","fmla":"*/ q15 1 q4"},{"name":"q16","fmla":"+- x2O 0 dxF1"},{"name":"q17","fmla":"+- x2O 0 dxF2"},{"name":"q18","fmla":"+- y2O 0 dyF1"},{"name":"q19","fmla":"+- y2O 0 dyF2"},{"name":"q20","fmla":"mod q16 q18 0"},{"name":"q21","fmla":"mod q17 q19 0"},{"name":"q22","fmla":"+- q21 0 q20"},{"name":"dxF","fmla":"?: q22 dxF1 dxF2"},{"name":"dyF","fmla":"?: q22 dyF1 dyF2"},{"name":"sdxF","fmla":"*/ dxF rw1 rO"},{"name":"sdyF","fmla":"*/ dyF rh1 rO"},{"name":"xF","fmla":"+- hc sdxF 0"},{"name":"yF","fmla":"+- vc sdyF 0"},{"name":"x1I","fmla":"*/ sx1 rI rw2"},{"name":"y1I","fmla":"*/ sy1 rI rh2"},{"name":"x2I","fmla":"*/ sx2 rI rw2"},{"name":"y2I","fmla":"*/ sy2 rI rh2"},{"name":"dxI","fmla":"+- x2I 0 x1I"},{"name":"dyI","fmla":"+- y2I 0 y1I"},{"name":"dI","fmla":"mod dxI dyI 0"},{"name":"v1","fmla":"*/ x1I y2I 1"},{"name":"v2","fmla":"*/ x2I y1I 1"},{"name":"DI","fmla":"+- v1 0 v2"},{"name":"v3","fmla":"*/ rI rI 1"},{"name":"v4","fmla":"*/ dI dI 1"},{"name":"v5","fmla":"*/ v3 v4 1"},{"name":"v6","fmla":"*/ DI DI 1"},{"name":"v7","fmla":"+- v5 0 v6"},{"name":"v8","fmla":"max v7 0"},{"name":"sdelI","fmla":"sqrt v8"},{"name":"v9","fmla":"*/ sdyO dxI 1"},{"name":"v10","fmla":"*/ v9 sdelI 1"},{"name":"v11","fmla":"*/ DI dyI 1"},{"name":"dxC1","fmla":"+/ v11 v10 v4"},{"name":"v12","fmla":"+- v11 0 v10"},{"name":"dxC2","fmla":"*/ v12 1 v4"},{"name":"adyI","fmla":"abs dyI"},{"name":"v13","fmla":"*/ adyI sdelI 1"},{"name":"v14","fmla":"*/ DI dxI -1"},{"name":"dyC1","fmla":"+/ v14 v13 v4"},{"name":"v15","fmla":"+- v14 0 v13"},{"name":"dyC2","fmla":"*/ v15 1 v4"},{"name":"v16","fmla":"+- x1I 0 dxC1"},{"name":"v17","fmla":"+- x1I 0 dxC2"},{"name":"v18","fmla":"+- y1I 0 dyC1"},{"name":"v19","fmla":"+- y1I 0 dyC2"},{"name":"v20","fmla":"mod v16 v18 0"},{"name":"v21","fmla":"mod v17 v19 0"},{"name":"v22","fmla":"+- v21 0 v20"},{"name":"dxC","fmla":"?: v22 dxC1 dxC2"},{"name":"dyC","fmla":"?: v22 dyC1 dyC2"},{"name":"sdxC","fmla":"*/ dxC rw2 rI"},{"name":"sdyC","fmla":"*/ dyC rh2 rI"},{"name":"xC","fmla":"+- hc sdxC 0"},{"name":"yC","fmla":"+- vc sdyC 0"},{"name":"wtI","fmla":"sin rw3 stAng"},{"name":"htI","fmla":"cos rh3 stAng"},{"name":"dxI","fmla":"cat2 rw3 htI wtI"},{"name":"dyI","fmla":"sat2 rh3 htI wtI"},{"name":"xI","fmla":"+- hc dxI 0"},{"name":"yI","fmla":"+- vc dyI 0"},{"name":"lptAng","fmla":"+- stAng 0 aAng"},{"name":"wtL","fmla":"sin rw3 lptAng"},{"name":"htL","fmla":"cos rh3 lptAng"},{"name":"dxL","fmla":"cat2 rw3 htL wtL"},{"name":"dyL","fmla":"sat2 rh3 htL wtL"},{"name":"xL","fmla":"+- hc dxL 0"},{"name":"yL","fmla":"+- vc dyL 0"},{"name":"dxK","fmla":"cos thh lptAng"},{"name":"dyK","fmla":"sin thh lptAng"},{"name":"xK","fmla":"+- xI dxK 0"},{"name":"yK","fmla":"+- yI dyK 0"},{"name":"dxJ","fmla":"cos thh lptAng"},{"name":"dyJ","fmla":"sin thh lptAng"},{"name":"xJ","fmla":"+- xI 0 dxJ 0"},{"name":"yJ","fmla":"+- yI 0 dyJ 0"},{"name":"p1","fmla":"+- xF 0 xC"},{"name":"p2","fmla":"+- yF 0 yC"},{"name":"p3","fmla":"mod p1 p2 0"},{"name":"p4","fmla":"*/ p3 1 2"},{"name":"p5","fmla":"+- p4 0 thh"},{"name":"xGp","fmla":"?: p5 xF xG"},{"name":"yGp","fmla":"?: p5 yF yG"},{"name":"xBp","fmla":"?: p5 xC xB"},{"name":"yBp","fmla":"?: p5 yC yB"},{"name":"en0","fmla":"at2 sdxF sdyF"},{"name":"en1","fmla":"+- en0 21600000 0"},{"name":"en2","fmla":"?: en0 en0 en1"},{"name":"od0","fmla":"+- en2 0 enAng"},{"name":"od1","fmla":"+- od0 21600000 0"},{"name":"od2","fmla":"?: od0 od0 od1"},{"name":"st0","fmla":"+- stAng 0 od2"},{"name":"st1","fmla":"+- st0 21600000 0"},{"name":"st2","fmla":"?: st0 st0 st1"},{"name":"sw0","fmla":"+- en2 0 st2"},{"name":"sw1","fmla":"+- sw0 21600000 0"},{"name":"swAng","fmla":"?: sw0 sw0 sw1"},{"name":"ist0","fmla":"at2 sdxC sdyC"},{"name":"ist1","fmla":"+- ist0 21600000 0"},{"name":"istAng","fmla":"?: ist0 ist0 ist1"},{"name":"id0","fmla":"+- istAng 0 enAng"},{"name":"id1","fmla":"+- id0 0 21600000"},{"name":"id2","fmla":"?: id0 id1 id0"},{"name":"ien0","fmla":"+- stAng 0 id2"},{"name":"ien1","fmla":"+- ien0 0 21600000"},{"name":"ien2","fmla":"?: ien1 ien1 ien0"},{"name":"isw1","fmla":"+- ien2 0 istAng"},{"name":"isw2","fmla":"+- isw1 0 21600000"},{"name":"iswAng","fmla":"?: isw1 isw2 isw1"},{"name":"wtE","fmla":"sin rw1 st2"},{"name":"htE","fmla":"cos rh1 st2"},{"name":"dxE","fmla":"cat2 rw1 htE wtE"},{"name":"dyE","fmla":"sat2 rh1 htE wtE"},{"name":"xE","fmla":"+- hc dxE 0"},{"name":"yE","fmla":"+- vc dyE 0"},{"name":"wtD","fmla":"sin rw2 ien2"},{"name":"htD","fmla":"cos rh2 ien2"},{"name":"dxD","fmla":"cat2 rw2 htD wtD"},{"name":"dyD","fmla":"sat2 rh2 htD wtD"},{"name":"xD","fmla":"+- hc dxD 0"},{"name":"yD","fmla":"+- vc dyD 0"},{"name":"xKp","fmla":"?: p5 xE xK"},{"name":"yKp","fmla":"?: p5 yE yK"},{"name":"xJp","fmla":"?: p5 xD xJ"},{"name":"yJp","fmla":"?: p5 yD yJ"},{"name":"aL","fmla":"+- lptAng 0 cd4"},{"name":"aA","fmla":"+- ptAng cd4 0"},{"name":"aB","fmla":"+- ptAng cd2 0"},{"name":"aJ","fmla":"+- lptAng cd2 0"},{"name":"idx","fmla":"cos rw1 2700000"},{"name":"idy","fmla":"sin rh1 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xL","y":"yL"}]},{"c":"L","pts":[{"x":"xKp","y":"yKp"}]},{"c":"L","pts":[{"x":"xE","y":"yE"}]},{"c":"A","wR":"rw1","hR":"rh1","stAng":"st2","swAng":"swAng"},{"c":"L","pts":[{"x":"xGp","y":"yGp"}]},{"c":"L","pts":[{"x":"xA","y":"yA"}]},{"c":"L","pts":[{"x":"xBp","y":"yBp"}]},{"c":"L","pts":[{"x":"xC","y":"yC"}]},{"c":"A","wR":"rw2","hR":"rh2","stAng":"istAng","swAng":"iswAng"},{"c":"L","pts":[{"x":"xJp","y":"yJp"}]},{"c":"Z"}]}]},"leftRightRibbon":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"},{"name":"adj3","fmla":"val 16667"}],"gd":[{"name":"a3","fmla":"pin 0 adj3 33333"},{"name":"maxAdj1","fmla":"+- 100000 0 a3"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"w1","fmla":"+- wd2 0 wd32"},{"name":"maxAdj2","fmla":"*/ 100000 w1 ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"x1","fmla":"*/ ss a2 100000"},{"name":"x4","fmla":"+- r 0 x1"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"dy2","fmla":"*/ h a3 -200000"},{"name":"ly1","fmla":"+- vc dy2 dy1"},{"name":"ry4","fmla":"+- vc dy1 dy2"},{"name":"ly2","fmla":"+- ly1 dy1 0"},{"name":"ry3","fmla":"+- b 0 ly2"},{"name":"ly4","fmla":"*/ ly2 2 1"},{"name":"ry1","fmla":"+- b 0 ly4"},{"name":"ly3","fmla":"+- ly4 0 ly1"},{"name":"ry2","fmla":"+- b 0 ly3"},{"name":"hR","fmla":"*/ a3 ss 400000"},{"name":"x2","fmla":"+- hc 0 wd32"},{"name":"x3","fmla":"+- hc wd32 0"},{"name":"y1","fmla":"+- ly1 hR 0"},{"name":"y2","fmla":"+- ry2 0 hR"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"ly2"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"ly1"}]},{"c":"L","pts":[{"x":"hc","y":"ly1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x4","y":"ry2"}]},{"c":"L","pts":[{"x":"x4","y":"ry1"}]},{"c":"L","pts":[{"x":"r","y":"ry3"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"L","pts":[{"x":"x4","y":"ry4"}]},{"c":"L","pts":[{"x":"hc","y":"ry4"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"ly3"}]},{"c":"L","pts":[{"x":"x1","y":"ly3"}]},{"c":"L","pts":[{"x":"x1","y":"ly4"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x3","y":"ry2"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"ly2"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"ly1"}]},{"c":"L","pts":[{"x":"hc","y":"ly1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x4","y":"ry2"}]},{"c":"L","pts":[{"x":"x4","y":"ry1"}]},{"c":"L","pts":[{"x":"r","y":"ry3"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"L","pts":[{"x":"x4","y":"ry4"}]},{"c":"L","pts":[{"x":"hc","y":"ry4"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"ly3"}]},{"c":"L","pts":[{"x":"x1","y":"ly3"}]},{"c":"L","pts":[{"x":"x1","y":"ly4"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"ry2"}]},{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"ly3"}]}]}]},"leftRightUpArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"q1","fmla":"+- 100000 0 maxAdj1"},{"name":"maxAdj3","fmla":"*/ q1 1 2"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"x1","fmla":"*/ ss a3 100000"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x5","fmla":"+- hc dx2 0"},{"name":"dx3","fmla":"*/ ss a1 200000"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc dx3 0"},{"name":"x6","fmla":"+- r 0 x1"},{"name":"dy2","fmla":"*/ ss a2 50000"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"y4","fmla":"+- b 0 dx2"},{"name":"y3","fmla":"+- y4 0 dx3"},{"name":"y5","fmla":"+- y4 dx3 0"},{"name":"il","fmla":"*/ dx3 x1 dx2"},{"name":"ir","fmla":"+- r 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x5","y":"x1"}]},{"c":"L","pts":[{"x":"x4","y":"x1"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x6","y":"y3"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x6","y":"b"}]},{"c":"L","pts":[{"x":"x6","y":"y5"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"Z"}]}]},"leftUpArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"+- 100000 0 maxAdj1"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"x1","fmla":"*/ ss a3 100000"},{"name":"dx2","fmla":"*/ ss a2 50000"},{"name":"x2","fmla":"+- r 0 dx2"},{"name":"y2","fmla":"+- b 0 dx2"},{"name":"dx4","fmla":"*/ ss a2 100000"},{"name":"x4","fmla":"+- r 0 dx4"},{"name":"y4","fmla":"+- b 0 dx4"},{"name":"dx3","fmla":"*/ ss a1 200000"},{"name":"x3","fmla":"+- x4 0 dx3"},{"name":"x5","fmla":"+- x4 dx3 0"},{"name":"y3","fmla":"+- y4 0 dx3"},{"name":"y5","fmla":"+- y4 dx3 0"},{"name":"il","fmla":"*/ dx3 x1 dx4"},{"name":"cx1","fmla":"+/ x1 x5 2"},{"name":"cy1","fmla":"+/ x1 y5 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"x4","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"x1"}]},{"c":"L","pts":[{"x":"x5","y":"x1"}]},{"c":"L","pts":[{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"Z"}]}]},"lightningBolt":{"gd":[{"name":"x1","fmla":"*/ w 5022 21600"},{"name":"x3","fmla":"*/ w 8472 21600"},{"name":"x4","fmla":"*/ w 8757 21600"},{"name":"x5","fmla":"*/ w 10012 21600"},{"name":"x8","fmla":"*/ w 12860 21600"},{"name":"x9","fmla":"*/ w 13917 21600"},{"name":"x11","fmla":"*/ w 16577 21600"},{"name":"y1","fmla":"*/ h 3890 21600"},{"name":"y2","fmla":"*/ h 6080 21600"},{"name":"y4","fmla":"*/ h 7437 21600"},{"name":"y6","fmla":"*/ h 9705 21600"},{"name":"y7","fmla":"*/ h 12007 21600"},{"name":"y10","fmla":"*/ h 14277 21600"},{"name":"y11","fmla":"*/ h 14915 21600"}],"paths":[{"w":21600,"h":21600,"cmds":[{"c":"M","pts":[{"x":"8472","y":"0"}]},{"c":"L","pts":[{"x":"12860","y":"6080"}]},{"c":"L","pts":[{"x":"11050","y":"6797"}]},{"c":"L","pts":[{"x":"16577","y":"12007"}]},{"c":"L","pts":[{"x":"14767","y":"12877"}]},{"c":"L","pts":[{"x":"21600","y":"21600"}]},{"c":"L","pts":[{"x":"10012","y":"14915"}]},{"c":"L","pts":[{"x":"12222","y":"13987"}]},{"c":"L","pts":[{"x":"5022","y":"9705"}]},{"c":"L","pts":[{"x":"7602","y":"8382"}]},{"c":"L","pts":[{"x":"0","y":"3890"}]},{"c":"Z"}]}]},"line":{"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"lineInv":{"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]}]},"mathDivide":{"av":[{"name":"adj1","fmla":"val 23520"},{"name":"adj2","fmla":"val 5880"},{"name":"adj3","fmla":"val 11760"}],"gd":[{"name":"a1","fmla":"pin 1000 adj1 36745"},{"name":"ma1","fmla":"+- 0 0 a1"},{"name":"ma3h","fmla":"+/ 73490 ma1 4"},{"name":"ma3w","fmla":"*/ 36745 w h"},{"name":"maxAdj3","fmla":"min ma3h ma3w"},{"name":"a3","fmla":"pin 1000 adj3 maxAdj3"},{"name":"m4a3","fmla":"*/ -4 a3 1"},{"name":"maxAdj2","fmla":"+- 73490 m4a3 a1"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"yg","fmla":"*/ h a2 100000"},{"name":"rad","fmla":"*/ h a3 100000"},{"name":"dx1","fmla":"*/ w 73490 200000"},{"name":"y3","fmla":"+- vc 0 dy1"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"a","fmla":"+- yg rad 0"},{"name":"y2","fmla":"+- y3 0 a"},{"name":"y1","fmla":"+- y2 0 rad"},{"name":"y5","fmla":"+- b 0 y1"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x3","fmla":"+- hc dx1 0"},{"name":"x2","fmla":"+- hc 0 rad"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"hc","y":"y1"}]},{"c":"A","wR":"rad","hR":"rad","stAng":"3cd4","swAng":"21600000"},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"y5"}]},{"c":"A","wR":"rad","hR":"rad","stAng":"cd4","swAng":"21600000"},{"c":"Z"},{"c":"M","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"Z"}]}]},"mathEqual":{"av":[{"name":"adj1","fmla":"val 23520"},{"name":"adj2","fmla":"val 11760"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 36745"},{"name":"2a1","fmla":"*/ a1 2 1"},{"name":"mAdj2","fmla":"+- 100000 0 2a1"},{"name":"a2","fmla":"pin 0 adj2 mAdj2"},{"name":"dy1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ h a2 200000"},{"name":"dx1","fmla":"*/ w 73490 200000"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y1","fmla":"+- y2 0 dy1"},{"name":"y4","fmla":"+- y3 dy1 0"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"yC1","fmla":"+/ y1 y2 2"},{"name":"yC2","fmla":"+/ y3 y4 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"Z"}]}]},"mathMinus":{"av":[{"name":"adj1","fmla":"val 23520"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"dx1","fmla":"*/ w 73490 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"}]}]},"mathMultiply":{"av":[{"name":"adj1","fmla":"val 23520"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 51965"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"a","fmla":"at2 w h"},{"name":"sa","fmla":"sin 1 a"},{"name":"ca","fmla":"cos 1 a"},{"name":"ta","fmla":"tan 1 a"},{"name":"dl","fmla":"mod w h 0"},{"name":"rw","fmla":"*/ dl 51965 100000"},{"name":"lM","fmla":"+- dl 0 rw"},{"name":"xM","fmla":"*/ ca lM 2"},{"name":"yM","fmla":"*/ sa lM 2"},{"name":"dxAM","fmla":"*/ sa th 2"},{"name":"dyAM","fmla":"*/ ca th 2"},{"name":"xA","fmla":"+- xM 0 dxAM"},{"name":"yA","fmla":"+- yM dyAM 0"},{"name":"xB","fmla":"+- xM dxAM 0"},{"name":"yB","fmla":"+- yM 0 dyAM"},{"name":"xBC","fmla":"+- hc 0 xB"},{"name":"yBC","fmla":"*/ xBC ta 1"},{"name":"yC","fmla":"+- yBC yB 0"},{"name":"xD","fmla":"+- r 0 xB"},{"name":"xE","fmla":"+- r 0 xA"},{"name":"yFE","fmla":"+- vc 0 yA"},{"name":"xFE","fmla":"*/ yFE 1 ta"},{"name":"xF","fmla":"+- xE 0 xFE"},{"name":"xL","fmla":"+- xA xFE 0"},{"name":"yG","fmla":"+- b 0 yA"},{"name":"yH","fmla":"+- b 0 yB"},{"name":"yI","fmla":"+- b 0 yC"},{"name":"xC2","fmla":"+- r 0 xM"},{"name":"yC3","fmla":"+- b 0 yM"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xA","y":"yA"}]},{"c":"L","pts":[{"x":"xB","y":"yB"}]},{"c":"L","pts":[{"x":"hc","y":"yC"}]},{"c":"L","pts":[{"x":"xD","y":"yB"}]},{"c":"L","pts":[{"x":"xE","y":"yA"}]},{"c":"L","pts":[{"x":"xF","y":"vc"}]},{"c":"L","pts":[{"x":"xE","y":"yG"}]},{"c":"L","pts":[{"x":"xD","y":"yH"}]},{"c":"L","pts":[{"x":"hc","y":"yI"}]},{"c":"L","pts":[{"x":"xB","y":"yH"}]},{"c":"L","pts":[{"x":"xA","y":"yG"}]},{"c":"L","pts":[{"x":"xL","y":"vc"}]},{"c":"Z"}]}]},"mathNotEqual":{"av":[{"name":"adj1","fmla":"val 23520"},{"name":"adj2","fmla":"val 6600000"},{"name":"adj3","fmla":"val 11760"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"crAng","fmla":"pin 4200000 adj2 6600000"},{"name":"2a1","fmla":"*/ a1 2 1"},{"name":"maxAdj3","fmla":"+- 100000 0 2a1"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"dy1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ h a3 200000"},{"name":"dx1","fmla":"*/ w 73490 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x8","fmla":"+- hc dx1 0"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y1","fmla":"+- y2 0 dy1"},{"name":"y4","fmla":"+- y3 dy1 0"},{"name":"cadj2","fmla":"+- crAng 0 cd4"},{"name":"xadj2","fmla":"tan hd2 cadj2"},{"name":"len","fmla":"mod xadj2 hd2 0"},{"name":"bhw","fmla":"*/ len dy1 hd2"},{"name":"bhw2","fmla":"*/ bhw 1 2"},{"name":"x7","fmla":"+- hc xadj2 bhw2"},{"name":"dx67","fmla":"*/ xadj2 y1 hd2"},{"name":"x6","fmla":"+- x7 0 dx67"},{"name":"dx57","fmla":"*/ xadj2 y2 hd2"},{"name":"x5","fmla":"+- x7 0 dx57"},{"name":"dx47","fmla":"*/ xadj2 y3 hd2"},{"name":"x4","fmla":"+- x7 0 dx47"},{"name":"dx37","fmla":"*/ xadj2 y4 hd2"},{"name":"x3","fmla":"+- x7 0 dx37"},{"name":"dx27","fmla":"*/ xadj2 2 1"},{"name":"x2","fmla":"+- x7 0 dx27"},{"name":"rx7","fmla":"+- x7 bhw 0"},{"name":"rx6","fmla":"+- x6 bhw 0"},{"name":"rx5","fmla":"+- x5 bhw 0"},{"name":"rx4","fmla":"+- x4 bhw 0"},{"name":"rx3","fmla":"+- x3 bhw 0"},{"name":"rx2","fmla":"+- x2 bhw 0"},{"name":"dx7","fmla":"*/ dy1 hd2 len"},{"name":"rxt","fmla":"+- x7 dx7 0"},{"name":"lxt","fmla":"+- rx7 0 dx7"},{"name":"rx","fmla":"?: cadj2 rxt rx7"},{"name":"lx","fmla":"?: cadj2 x7 lxt"},{"name":"dy3","fmla":"*/ dy1 xadj2 len"},{"name":"dy4","fmla":"+- 0 0 dy3"},{"name":"ry","fmla":"?: cadj2 dy3 t"},{"name":"ly","fmla":"?: cadj2 t dy4"},{"name":"dlx","fmla":"+- w 0 rx"},{"name":"drx","fmla":"+- w 0 lx"},{"name":"dly","fmla":"+- h 0 ry"},{"name":"dry","fmla":"+- h 0 ly"},{"name":"xC1","fmla":"+/ rx lx 2"},{"name":"xC2","fmla":"+/ drx dlx 2"},{"name":"yC1","fmla":"+/ ry ly 2"},{"name":"yC2","fmla":"+/ y1 y2 2"},{"name":"yC3","fmla":"+/ y3 y4 2"},{"name":"yC4","fmla":"+/ dry dly 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x6","y":"y1"}]},{"c":"L","pts":[{"x":"lx","y":"ly"}]},{"c":"L","pts":[{"x":"rx","y":"ry"}]},{"c":"L","pts":[{"x":"rx6","y":"y1"}]},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"x8","y":"y2"}]},{"c":"L","pts":[{"x":"rx5","y":"y2"}]},{"c":"L","pts":[{"x":"rx4","y":"y3"}]},{"c":"L","pts":[{"x":"x8","y":"y3"}]},{"c":"L","pts":[{"x":"x8","y":"y4"}]},{"c":"L","pts":[{"x":"rx3","y":"y4"}]},{"c":"L","pts":[{"x":"drx","y":"dry"}]},{"c":"L","pts":[{"x":"dlx","y":"dly"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"}]}]},"mathPlus":{"av":[{"name":"adj1","fmla":"val 23520"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 73490"},{"name":"dx1","fmla":"*/ w 73490 200000"},{"name":"dy1","fmla":"*/ h 73490 200000"},{"name":"dx2","fmla":"*/ ss a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dx2"},{"name":"y3","fmla":"+- vc dx2 0"},{"name":"y4","fmla":"+- vc dy1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"Z"}]}]},"moon":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 87500"},{"name":"g0","fmla":"*/ ss a 100000"},{"name":"g0w","fmla":"*/ g0 w ss"},{"name":"g1","fmla":"+- ss 0 g0"},{"name":"g2","fmla":"*/ g0 g0 g1"},{"name":"g3","fmla":"*/ ss ss g1"},{"name":"g4","fmla":"*/ g3 2 1"},{"name":"g5","fmla":"+- g4 0 g2"},{"name":"g6","fmla":"+- g5 0 g0"},{"name":"g6w","fmla":"*/ g6 w ss"},{"name":"g7","fmla":"*/ g5 1 2"},{"name":"g8","fmla":"+- g7 0 g0"},{"name":"dy1","fmla":"*/ g8 hd2 ss"},{"name":"g10h","fmla":"+- vc 0 dy1"},{"name":"g11h","fmla":"+- vc dy1 0"},{"name":"g12","fmla":"*/ g0 9598 32768"},{"name":"g12w","fmla":"*/ g12 w ss"},{"name":"g13","fmla":"+- ss 0 g12"},{"name":"q1","fmla":"*/ ss ss 1"},{"name":"q2","fmla":"*/ g13 g13 1"},{"name":"q3","fmla":"+- q1 0 q2"},{"name":"q4","fmla":"sqrt q3"},{"name":"dy4","fmla":"*/ q4 hd2 ss"},{"name":"g15h","fmla":"+- vc 0 dy4"},{"name":"g16h","fmla":"+- vc dy4 0"},{"name":"g17w","fmla":"+- g6w 0 g0w"},{"name":"g18w","fmla":"*/ g17w 1 2"},{"name":"dx2p","fmla":"+- g0w g18w w"},{"name":"dx2","fmla":"*/ dx2p -1 1"},{"name":"dy2","fmla":"*/ hd2 -1 1"},{"name":"stAng1","fmla":"at2 dx2 dy2"},{"name":"enAngp1","fmla":"at2 dx2 hd2"},{"name":"enAng1","fmla":"+- enAngp1 0 21600000"},{"name":"swAng1","fmla":"+- enAng1 0 stAng1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"r","y":"b"}]},{"c":"A","wR":"w","hR":"hd2","stAng":"cd4","swAng":"cd2"},{"c":"A","wR":"g18w","hR":"dy1","stAng":"stAng1","swAng":"swAng1"},{"c":"Z"}]}]},"nonIsoscelesTrapezoid":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 w ss"},{"name":"a1","fmla":"pin 0 adj1 maxAdj"},{"name":"a2","fmla":"pin 0 adj2 maxAdj"},{"name":"x1","fmla":"*/ ss a1 200000"},{"name":"x2","fmla":"*/ ss a1 100000"},{"name":"dx3","fmla":"*/ ss a2 100000"},{"name":"x3","fmla":"+- r 0 dx3"},{"name":"x4","fmla":"+/ r x3 2"},{"name":"il","fmla":"*/ wd3 a1 maxAdj"},{"name":"adjm","fmla":"max a1 a2"},{"name":"it","fmla":"*/ hd3 adjm maxAdj"},{"name":"irt","fmla":"*/ wd3 a2 maxAdj"},{"name":"ir","fmla":"+- r 0 irt"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"noSmoking":{"av":[{"name":"adj","fmla":"val 18750"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dr","fmla":"*/ ss a 100000"},{"name":"iwd2","fmla":"+- wd2 0 dr"},{"name":"ihd2","fmla":"+- hd2 0 dr"},{"name":"ang","fmla":"at2 w h"},{"name":"ct","fmla":"cos ihd2 ang"},{"name":"st","fmla":"sin iwd2 ang"},{"name":"m","fmla":"mod ct st 0"},{"name":"n","fmla":"*/ iwd2 ihd2 m"},{"name":"drd2","fmla":"*/ dr 1 2"},{"name":"dang","fmla":"at2 n drd2"},{"name":"2dang","fmla":"*/ dang 2 1"},{"name":"swAng","fmla":"+- -10800000 2dang 0"},{"name":"t3","fmla":"at2 w h"},{"name":"stAng1","fmla":"+- t3 0 dang"},{"name":"stAng2","fmla":"+- stAng1 0 cd2"},{"name":"ct1","fmla":"cos ihd2 stAng1"},{"name":"st1","fmla":"sin iwd2 stAng1"},{"name":"m1","fmla":"mod ct1 st1 0"},{"name":"n1","fmla":"*/ iwd2 ihd2 m1"},{"name":"dx1","fmla":"cos n1 stAng1"},{"name":"dy1","fmla":"sin n1 stAng1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"x2","fmla":"+- hc 0 dx1"},{"name":"y2","fmla":"+- vc 0 dy1"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"3cd4","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"},{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"stAng1","swAng":"swAng"},{"c":"Z"},{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"stAng2","swAng":"swAng"},{"c":"Z"}]}]},"notchedRightArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 w ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- r 0 dx2"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"x1","fmla":"*/ dy1 dx2 hd2"},{"name":"x3","fmla":"+- r 0 x1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"vc"}]},{"c":"Z"}]}]},"octagon":{"av":[{"name":"adj","fmla":"val 29289"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"},{"name":"il","fmla":"*/ x1 1 2"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"x1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"Z"}]}]},"parallelogram":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"maxAdj","fmla":"*/ 100000 w ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"x1","fmla":"*/ ss a 200000"},{"name":"x2","fmla":"*/ ss a 100000"},{"name":"x6","fmla":"+- r 0 x1"},{"name":"x5","fmla":"+- r 0 x2"},{"name":"x3","fmla":"*/ x5 1 2"},{"name":"x4","fmla":"+- r 0 x3"},{"name":"il","fmla":"*/ wd2 a maxAdj"},{"name":"q1","fmla":"*/ 5 a maxAdj"},{"name":"q2","fmla":"+/ 1 q1 12"},{"name":"il","fmla":"*/ q2 w 1"},{"name":"it","fmla":"*/ q2 h 1"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 it"},{"name":"q3","fmla":"*/ h hc x2"},{"name":"y1","fmla":"pin 0 q3 h"},{"name":"y2","fmla":"+- b 0 y1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x5","y":"b"}]},{"c":"Z"}]}]},"pentagon":{"av":[{"name":"hf","fmla":"val 105146"},{"name":"vf","fmla":"val 110557"}],"gd":[{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"svc","fmla":"*/ vc  vf 100000"},{"name":"dx1","fmla":"cos swd2 1080000"},{"name":"dx2","fmla":"cos swd2 18360000"},{"name":"dy1","fmla":"sin shd2 1080000"},{"name":"dy2","fmla":"sin shd2 18360000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- svc 0 dy1"},{"name":"y2","fmla":"+- svc 0 dy2"},{"name":"it","fmla":"*/ y1 dx2 dx1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"Z"}]}]},"pie":{"av":[{"name":"adj1","fmla":"val 0"},{"name":"adj2","fmla":"val 16200000"}],"gd":[{"name":"stAng","fmla":"pin 0 adj1 21599999"},{"name":"enAng","fmla":"pin 0 adj2 21599999"},{"name":"sw1","fmla":"+- enAng 0 stAng"},{"name":"sw2","fmla":"+- sw1 21600000 0"},{"name":"swAng","fmla":"?: sw1 sw1 sw2"},{"name":"wt1","fmla":"sin wd2 stAng"},{"name":"ht1","fmla":"cos hd2 stAng"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"wt2","fmla":"sin wd2 enAng"},{"name":"ht2","fmla":"cos hd2 enAng"},{"name":"dx2","fmla":"cat2 wd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 hd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"},{"c":"L","pts":[{"x":"hc","y":"vc"}]},{"c":"Z"}]}]},"pieWedge":{"gd":[{"name":"g1","fmla":"cos w 13500000"},{"name":"g2","fmla":"sin h 13500000"},{"name":"x1","fmla":"+- r g1 0"},{"name":"y1","fmla":"+- b g2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"A","wR":"w","hR":"h","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"plaque":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"},{"name":"il","fmla":"*/ x1 70711 100000"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"-5400000"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"-5400000"},{"c":"Z"}]}]},"plaqueTabs":{"gd":[{"name":"md","fmla":"mod w h 0"},{"name":"dx","fmla":"*/ 1 md 20"},{"name":"y1","fmla":"+- 0 b dx"},{"name":"x1","fmla":"+- 0 r dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"dx","y":"t"}]},{"c":"A","wR":"dx","hR":"dx","stAng":"0","swAng":"cd4"},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"dx","hR":"dx","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"dx"}]},{"c":"A","wR":"dx","hR":"dx","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"b"}]},{"c":"A","wR":"dx","hR":"dx","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"plus":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"},{"name":"d","fmla":"+- w 0 h"},{"name":"il","fmla":"?: d l x1"},{"name":"ir","fmla":"?: d r x2"},{"name":"it","fmla":"?: d x1 t"},{"name":"ib","fmla":"?: d y2 b"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"x1"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"r","y":"x1"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"Z"}]}]},"quadArrow":{"av":[{"name":"adj1","fmla":"val 22500"},{"name":"adj2","fmla":"val 22500"},{"name":"adj3","fmla":"val 22500"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"q1","fmla":"+- 100000 0 maxAdj1"},{"name":"maxAdj3","fmla":"*/ q1 1 2"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"x1","fmla":"*/ ss a3 100000"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x5","fmla":"+- hc dx2 0"},{"name":"dx3","fmla":"*/ ss a1 200000"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc dx3 0"},{"name":"x6","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- vc 0 dx2"},{"name":"y5","fmla":"+- vc dx2 0"},{"name":"y3","fmla":"+- vc 0 dx3"},{"name":"y4","fmla":"+- vc dx3 0"},{"name":"y6","fmla":"+- b 0 x1"},{"name":"il","fmla":"*/ dx3 x1 dx2"},{"name":"ir","fmla":"+- r 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"x1"}]},{"c":"L","pts":[{"x":"x2","y":"x1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x5","y":"x1"}]},{"c":"L","pts":[{"x":"x4","y":"x1"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"x6","y":"y3"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x6","y":"y5"}]},{"c":"L","pts":[{"x":"x6","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y6"}]},{"c":"L","pts":[{"x":"x5","y":"y6"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y6"}]},{"c":"L","pts":[{"x":"x3","y":"y6"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"Z"}]}]},"quadArrowCallout":{"av":[{"name":"adj1","fmla":"val 18515"},{"name":"adj2","fmla":"val 18515"},{"name":"adj3","fmla":"val 18515"},{"name":"adj4","fmla":"val 48123"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"+- 50000 0 a2"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 2 1"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin a1 adj4 maxAdj4"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"dx3","fmla":"*/ ss a1 200000"},{"name":"ah","fmla":"*/ ss a3 100000"},{"name":"dx1","fmla":"*/ w a4 200000"},{"name":"dy1","fmla":"*/ h a4 200000"},{"name":"x8","fmla":"+- r 0 ah"},{"name":"x2","fmla":"+- hc 0 dx1"},{"name":"x7","fmla":"+- hc dx1 0"},{"name":"x3","fmla":"+- hc 0 dx2"},{"name":"x6","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc 0 dx3"},{"name":"x5","fmla":"+- hc dx3 0"},{"name":"y8","fmla":"+- b 0 ah"},{"name":"y2","fmla":"+- vc 0 dy1"},{"name":"y7","fmla":"+- vc dy1 0"},{"name":"y3","fmla":"+- vc 0 dx2"},{"name":"y6","fmla":"+- vc dx2 0"},{"name":"y4","fmla":"+- vc 0 dx3"},{"name":"y5","fmla":"+- vc dx3 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"ah","y":"y3"}]},{"c":"L","pts":[{"x":"ah","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"ah"}]},{"c":"L","pts":[{"x":"x3","y":"ah"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x6","y":"ah"}]},{"c":"L","pts":[{"x":"x5","y":"ah"}]},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"L","pts":[{"x":"x7","y":"y2"}]},{"c":"L","pts":[{"x":"x7","y":"y4"}]},{"c":"L","pts":[{"x":"x8","y":"y4"}]},{"c":"L","pts":[{"x":"x8","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x8","y":"y6"}]},{"c":"L","pts":[{"x":"x8","y":"y5"}]},{"c":"L","pts":[{"x":"x7","y":"y5"}]},{"c":"L","pts":[{"x":"x7","y":"y7"}]},{"c":"L","pts":[{"x":"x5","y":"y7"}]},{"c":"L","pts":[{"x":"x5","y":"y8"}]},{"c":"L","pts":[{"x":"x6","y":"y8"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"x3","y":"y8"}]},{"c":"L","pts":[{"x":"x4","y":"y8"}]},{"c":"L","pts":[{"x":"x4","y":"y7"}]},{"c":"L","pts":[{"x":"x2","y":"y7"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"L","pts":[{"x":"ah","y":"y5"}]},{"c":"L","pts":[{"x":"ah","y":"y6"}]},{"c":"Z"}]}]},"rect":{"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"ribbon":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 33333"},{"name":"a2","fmla":"pin 25000 adj2 75000"},{"name":"x10","fmla":"+- r 0 wd8"},{"name":"dx2","fmla":"*/ w a2 200000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x9","fmla":"+- hc dx2 0"},{"name":"x3","fmla":"+- x2 wd32 0"},{"name":"x8","fmla":"+- x9 0 wd32"},{"name":"x5","fmla":"+- x2 wd8 0"},{"name":"x6","fmla":"+- x9 0 wd8"},{"name":"x4","fmla":"+- x5 0 wd32"},{"name":"x7","fmla":"+- x6 wd32 0"},{"name":"y1","fmla":"*/ h a1 200000"},{"name":"y2","fmla":"*/ h a1 100000"},{"name":"y4","fmla":"+- b 0 y2"},{"name":"y3","fmla":"*/ y4 1 2"},{"name":"hR","fmla":"*/ h a1 400000"},{"name":"y5","fmla":"+- b 0 hR"},{"name":"y6","fmla":"+- y2 0 hR"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"t"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x8","y":"y2"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x10","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y5"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"wd8","y":"y3"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x5","y":"hR"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x6","y":"hR"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd2","swAng":"-5400000"},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"t"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x8","y":"y2"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"x10","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y5"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x3","y":"b"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"wd8","y":"y3"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x5","y":"hR"}]},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"M","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"x6","y":"hR"}]},{"c":"M","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y6"}]},{"c":"M","pts":[{"x":"x9","y":"y6"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]}]}]},"ribbon2":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 33333"},{"name":"a2","fmla":"pin 25000 adj2 75000"},{"name":"x10","fmla":"+- r 0 wd8"},{"name":"dx2","fmla":"*/ w a2 200000"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x9","fmla":"+- hc dx2 0"},{"name":"x3","fmla":"+- x2 wd32 0"},{"name":"x8","fmla":"+- x9 0 wd32"},{"name":"x5","fmla":"+- x2 wd8 0"},{"name":"x6","fmla":"+- x9 0 wd8"},{"name":"x4","fmla":"+- x5 0 wd32"},{"name":"x7","fmla":"+- x6 wd32 0"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- b 0 dy1"},{"name":"dy2","fmla":"*/ h a1 100000"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"y4","fmla":"+- t dy2 0"},{"name":"y3","fmla":"+/ y4 b 2"},{"name":"hR","fmla":"*/ h a1 400000"},{"name":"y6","fmla":"+- b 0 hR"},{"name":"y7","fmla":"+- y1 0 hR"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x4","y":"b"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x8","y":"y2"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x10","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"hR"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"-5400000"},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"wd8","y":"y3"}]},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x5","y":"y6"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"0","swAng":"-5400000"},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x6","y":"y6"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"wd8","y":"y3"}]},{"c":"L","pts":[{"x":"l","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"hR"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x8","y":"t"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x10","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x7","y":"b"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"A","wR":"wd32","hR":"hR","stAng":"3cd4","swAng":"cd2"},{"c":"Z"},{"c":"M","pts":[{"x":"x5","y":"y2"}]},{"c":"L","pts":[{"x":"x5","y":"y6"}]},{"c":"M","pts":[{"x":"x6","y":"y6"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"M","pts":[{"x":"x2","y":"y7"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"M","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"x9","y":"y7"}]}]}]},"rightArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 w ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dx1","fmla":"*/ ss a2 100000"},{"name":"x1","fmla":"+- r 0 dx1"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"dx2","fmla":"*/ y1 dx1 hd2"},{"name":"x2","fmla":"+- x1 dx2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"Z"}]}]},"rightArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 64977"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 100000 w ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss w"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dy1","fmla":"*/ ss a2 100000"},{"name":"dy2","fmla":"*/ ss a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"dx3","fmla":"*/ ss a3 100000"},{"name":"x3","fmla":"+- r 0 dx3"},{"name":"x2","fmla":"*/ w a4 100000"},{"name":"x1","fmla":"*/ x2 1 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"rightBrace":{"av":[{"name":"adj1","fmla":"val 8333"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 100000"},{"name":"q1","fmla":"+- 100000 0 a2"},{"name":"q2","fmla":"min q1 a2"},{"name":"q3","fmla":"*/ q2 1 2"},{"name":"maxAdj1","fmla":"*/ q3 h ss"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"y1","fmla":"*/ ss a1 100000"},{"name":"y3","fmla":"*/ h a2 100000"},{"name":"y2","fmla":"+- y3 0 y1"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"dx1","fmla":"cos wd2 2700000"},{"name":"dy1","fmla":"sin y1 2700000"},{"name":"ir","fmla":"+- l dx1 0"},{"name":"it","fmla":"+- y1 0 dy1"},{"name":"ib","fmla":"+- b dy1 y1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"hc","y":"y2"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"-5400000"},{"c":"A","wR":"wd2","hR":"y1","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"y4"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"hc","y":"y2"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"cd2","swAng":"-5400000"},{"c":"A","wR":"wd2","hR":"y1","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"hc","y":"y4"}]},{"c":"A","wR":"wd2","hR":"y1","stAng":"0","swAng":"cd4"}]}]},"rightBracket":{"av":[{"name":"adj","fmla":"val 8333"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 h ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"y1","fmla":"*/ ss a 100000"},{"name":"y2","fmla":"+- b 0 y1"},{"name":"dx1","fmla":"cos w 2700000"},{"name":"dy1","fmla":"sin y1 2700000"},{"name":"ir","fmla":"+- l dx1 0"},{"name":"it","fmla":"+- y1 0 dy1"},{"name":"ib","fmla":"+- b dy1 y1"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"w","hR":"y1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"w","hR":"y1","stAng":"0","swAng":"cd4"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"w","hR":"y1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"w","hR":"y1","stAng":"0","swAng":"cd4"}]}]},"round1Rect":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"*/ ss a 100000"},{"name":"x1","fmla":"+- r 0 dx1"},{"name":"idx","fmla":"*/ dx1 29289 100000"},{"name":"ir","fmla":"+- r 0 idx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"A","wR":"dx1","hR":"dx1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"round2DiagRect":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"x1","fmla":"*/ ss a1 100000"},{"name":"y1","fmla":"+- b 0 x1"},{"name":"a","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- r 0 a"},{"name":"y2","fmla":"+- b 0 a"},{"name":"dx1","fmla":"*/ x1 29289 100000"},{"name":"dx2","fmla":"*/ a 29289 100000"},{"name":"d","fmla":"+- dx1 0 dx2"},{"name":"dx","fmla":"?: d dx1 dx2"},{"name":"ir","fmla":"+- r 0 dx"},{"name":"ib","fmla":"+- b 0 dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"a","hR":"a","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"a","y":"b"}]},{"c":"A","wR":"a","hR":"a","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"Z"}]}]},"round2SameRect":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"tx1","fmla":"*/ ss a1 100000"},{"name":"tx2","fmla":"+- r 0 tx1"},{"name":"bx1","fmla":"*/ ss a2 100000"},{"name":"bx2","fmla":"+- r 0 bx1"},{"name":"by1","fmla":"+- b 0 bx1"},{"name":"d","fmla":"+- tx1 0 bx1"},{"name":"tdx","fmla":"*/ tx1 29289 100000"},{"name":"bdx","fmla":"*/ bx1 29289 100000"},{"name":"il","fmla":"?: d tdx bdx"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 bdx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"tx1","y":"t"}]},{"c":"L","pts":[{"x":"tx2","y":"t"}]},{"c":"A","wR":"tx1","hR":"tx1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"by1"}]},{"c":"A","wR":"bx1","hR":"bx1","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"bx1","y":"b"}]},{"c":"A","wR":"bx1","hR":"bx1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"tx1"}]},{"c":"A","wR":"tx1","hR":"tx1","stAng":"cd2","swAng":"cd4"},{"c":"Z"}]}]},"roundRect":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"x1","fmla":"*/ ss a 100000"},{"name":"x2","fmla":"+- r 0 x1"},{"name":"y2","fmla":"+- b 0 x1"},{"name":"il","fmla":"*/ x1 29289 100000"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"rtTriangle":{"gd":[{"name":"it","fmla":"*/ h 7 12"},{"name":"ir","fmla":"*/ w 7 12"},{"name":"ib","fmla":"*/ h 11 12"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"smileyFace":{"av":[{"name":"adj","fmla":"val 4653"}],"gd":[{"name":"a","fmla":"pin -4653 adj 4653"},{"name":"x1","fmla":"*/ w 4969 21699"},{"name":"x2","fmla":"*/ w 6215 21600"},{"name":"x3","fmla":"*/ w 13135 21600"},{"name":"x4","fmla":"*/ w 16640 21600"},{"name":"y1","fmla":"*/ h 7570 21600"},{"name":"y3","fmla":"*/ h 16515 21600"},{"name":"dy2","fmla":"*/ h a 100000"},{"name":"y2","fmla":"+- y3 0 dy2"},{"name":"y4","fmla":"+- y3 dy2 0"},{"name":"dy3","fmla":"*/ h a 50000"},{"name":"y5","fmla":"+- y4 dy3 0"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"},{"name":"wR","fmla":"*/ w 1125 21600"},{"name":"hR","fmla":"*/ h 1125 21600"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"21600000"},{"c":"Z"}]},{"fill":"darkenLess","cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"A","wR":"wR","hR":"hR","stAng":"cd2","swAng":"21600000"},{"c":"M","pts":[{"x":"x3","y":"y1"}]},{"c":"A","wR":"wR","hR":"hR","stAng":"cd2","swAng":"21600000"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"x1","y":"y2"}]},{"c":"Q","pts":[{"x":"hc","y":"y5"},{"x":"x4","y":"y2"}]}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"21600000"},{"c":"Z"}]}]},"snip1Rect":{"av":[{"name":"adj","fmla":"val 16667"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"*/ ss a 100000"},{"name":"x1","fmla":"+- r 0 dx1"},{"name":"it","fmla":"*/ dx1 1 2"},{"name":"ir","fmla":"+/ x1 r 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"dx1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"snip2DiagRect":{"av":[{"name":"adj1","fmla":"val 0"},{"name":"adj2","fmla":"val 16667"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"lx1","fmla":"*/ ss a1 100000"},{"name":"lx2","fmla":"+- r 0 lx1"},{"name":"ly1","fmla":"+- b 0 lx1"},{"name":"rx1","fmla":"*/ ss a2 100000"},{"name":"rx2","fmla":"+- r 0 rx1"},{"name":"ry1","fmla":"+- b 0 rx1"},{"name":"d","fmla":"+- lx1 0 rx1"},{"name":"dx","fmla":"?: d lx1 rx1"},{"name":"il","fmla":"*/ dx 1 2"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"lx1","y":"t"}]},{"c":"L","pts":[{"x":"rx2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"rx1"}]},{"c":"L","pts":[{"x":"r","y":"ly1"}]},{"c":"L","pts":[{"x":"lx2","y":"b"}]},{"c":"L","pts":[{"x":"rx1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"ry1"}]},{"c":"L","pts":[{"x":"l","y":"lx1"}]},{"c":"Z"}]}]},"snip2SameRect":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"tx1","fmla":"*/ ss a1 100000"},{"name":"tx2","fmla":"+- r 0 tx1"},{"name":"bx1","fmla":"*/ ss a2 100000"},{"name":"bx2","fmla":"+- r 0 bx1"},{"name":"by1","fmla":"+- b 0 bx1"},{"name":"d","fmla":"+- tx1 0 bx1"},{"name":"dx","fmla":"?: d tx1 bx1"},{"name":"il","fmla":"*/ dx 1 2"},{"name":"ir","fmla":"+- r 0 il"},{"name":"it","fmla":"*/ tx1 1 2"},{"name":"ib","fmla":"+/ by1 b 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"tx1","y":"t"}]},{"c":"L","pts":[{"x":"tx2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"tx1"}]},{"c":"L","pts":[{"x":"r","y":"by1"}]},{"c":"L","pts":[{"x":"bx2","y":"b"}]},{"c":"L","pts":[{"x":"bx1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"by1"}]},{"c":"L","pts":[{"x":"l","y":"tx1"}]},{"c":"Z"}]}]},"snipRoundRect":{"av":[{"name":"adj1","fmla":"val 16667"},{"name":"adj2","fmla":"val 16667"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 50000"},{"name":"a2","fmla":"pin 0 adj2 50000"},{"name":"x1","fmla":"*/ ss a1 100000"},{"name":"dx2","fmla":"*/ ss a2 100000"},{"name":"x2","fmla":"+- r 0 dx2"},{"name":"il","fmla":"*/ x1 29289 100000"},{"name":"ir","fmla":"+/ x2 r 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"dx2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"x1"}]},{"c":"A","wR":"x1","hR":"x1","stAng":"cd2","swAng":"cd4"},{"c":"Z"}]}]},"squareTabs":{"gd":[{"name":"md","fmla":"mod w h 0"},{"name":"dx","fmla":"*/ 1 md 20"},{"name":"y1","fmla":"+- 0 b dx"},{"name":"x1","fmla":"+- 0 r dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"dx","y":"t"}]},{"c":"L","pts":[{"x":"dx","y":"dx"}]},{"c":"L","pts":[{"x":"l","y":"dx"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"dx","y":"y1"}]},{"c":"L","pts":[{"x":"dx","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"dx"}]},{"c":"L","pts":[{"x":"x1","y":"dx"}]},{"c":"Z"}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"Z"}]}]},"star10":{"av":[{"name":"adj","fmla":"val 42533"},{"name":"hf","fmla":"val 105146"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"dx1","fmla":"*/ swd2 95106 100000"},{"name":"dx2","fmla":"*/ swd2 58779 100000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"dy1","fmla":"*/ hd2 80902 100000"},{"name":"dy2","fmla":"*/ hd2 30902 100000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ swd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 80902 100000"},{"name":"sdx2","fmla":"*/ iwd2 30902 100000"},{"name":"sdy1","fmla":"*/ ihd2 95106 100000"},{"name":"sdy2","fmla":"*/ ihd2 58779 100000"},{"name":"sx1","fmla":"+- hc 0 iwd2"},{"name":"sx2","fmla":"+- hc 0 sdx1"},{"name":"sx3","fmla":"+- hc 0 sdx2"},{"name":"sx4","fmla":"+- hc sdx2 0"},{"name":"sx5","fmla":"+- hc sdx1 0"},{"name":"sx6","fmla":"+- hc iwd2 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc sdy2 0"},{"name":"sy4","fmla":"+- vc sdy1 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"sx2","y":"sy2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx4","y":"sy1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"sx5","y":"sy2"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"sx6","y":"vc"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"sx5","y":"sy3"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"sx4","y":"sy4"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx3","y":"sy4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"sx2","y":"sy3"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"sx1","y":"vc"}]},{"c":"Z"}]}]},"star12":{"av":[{"name":"adj","fmla":"val 37500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"cos wd2 1800000"},{"name":"dy1","fmla":"sin hd2 3600000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x3","fmla":"*/ w 3 4"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y3","fmla":"*/ h 3 4"},{"name":"y4","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"cos iwd2 900000"},{"name":"sdx2","fmla":"cos iwd2 2700000"},{"name":"sdx3","fmla":"cos iwd2 4500000"},{"name":"sdy1","fmla":"sin ihd2 4500000"},{"name":"sdy2","fmla":"sin ihd2 2700000"},{"name":"sdy3","fmla":"sin ihd2 900000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc 0 sdx3"},{"name":"sx4","fmla":"+- hc sdx3 0"},{"name":"sx5","fmla":"+- hc sdx2 0"},{"name":"sx6","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc 0 sdy3"},{"name":"sy4","fmla":"+- vc sdy3 0"},{"name":"sy5","fmla":"+- vc sdy2 0"},{"name":"sy6","fmla":"+- vc sdy1 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy3"}]},{"c":"L","pts":[{"x":"x1","y":"hd4"}]},{"c":"L","pts":[{"x":"sx2","y":"sy2"}]},{"c":"L","pts":[{"x":"wd4","y":"y1"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx4","y":"sy1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"sx5","y":"sy2"}]},{"c":"L","pts":[{"x":"x4","y":"hd4"}]},{"c":"L","pts":[{"x":"sx6","y":"sy3"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx6","y":"sy4"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"sx5","y":"sy5"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"sx4","y":"sy6"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx3","y":"sy6"}]},{"c":"L","pts":[{"x":"wd4","y":"y4"}]},{"c":"L","pts":[{"x":"sx2","y":"sy5"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"sx1","y":"sy4"}]},{"c":"Z"}]}]},"star16":{"av":[{"name":"adj","fmla":"val 37500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"*/ wd2 92388 100000"},{"name":"dx2","fmla":"*/ wd2 70711 100000"},{"name":"dx3","fmla":"*/ wd2 38268 100000"},{"name":"dy1","fmla":"*/ hd2 92388 100000"},{"name":"dy2","fmla":"*/ hd2 70711 100000"},{"name":"dy3","fmla":"*/ hd2 38268 100000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc dx3 0"},{"name":"x5","fmla":"+- hc dx2 0"},{"name":"x6","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc 0 dy3"},{"name":"y4","fmla":"+- vc dy3 0"},{"name":"y5","fmla":"+- vc dy2 0"},{"name":"y6","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 98079 100000"},{"name":"sdx2","fmla":"*/ iwd2 83147 100000"},{"name":"sdx3","fmla":"*/ iwd2 55557 100000"},{"name":"sdx4","fmla":"*/ iwd2 19509 100000"},{"name":"sdy1","fmla":"*/ ihd2 98079 100000"},{"name":"sdy2","fmla":"*/ ihd2 83147 100000"},{"name":"sdy3","fmla":"*/ ihd2 55557 100000"},{"name":"sdy4","fmla":"*/ ihd2 19509 100000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc 0 sdx3"},{"name":"sx4","fmla":"+- hc 0 sdx4"},{"name":"sx5","fmla":"+- hc sdx4 0"},{"name":"sx6","fmla":"+- hc sdx3 0"},{"name":"sx7","fmla":"+- hc sdx2 0"},{"name":"sx8","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc 0 sdy3"},{"name":"sy4","fmla":"+- vc 0 sdy4"},{"name":"sy5","fmla":"+- vc sdy4 0"},{"name":"sy6","fmla":"+- vc sdy3 0"},{"name":"sy7","fmla":"+- vc sdy2 0"},{"name":"sy8","fmla":"+- vc sdy1 0"},{"name":"idx","fmla":"cos iwd2 2700000"},{"name":"idy","fmla":"sin ihd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"ib","fmla":"+- vc idy 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy4"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"sx2","y":"sy3"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"sx3","y":"sy2"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"sx4","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx5","y":"sy1"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"sx6","y":"sy2"}]},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"L","pts":[{"x":"sx7","y":"sy3"}]},{"c":"L","pts":[{"x":"x6","y":"y3"}]},{"c":"L","pts":[{"x":"sx8","y":"sy4"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx8","y":"sy5"}]},{"c":"L","pts":[{"x":"x6","y":"y4"}]},{"c":"L","pts":[{"x":"sx7","y":"sy6"}]},{"c":"L","pts":[{"x":"x5","y":"y5"}]},{"c":"L","pts":[{"x":"sx6","y":"sy7"}]},{"c":"L","pts":[{"x":"x4","y":"y6"}]},{"c":"L","pts":[{"x":"sx5","y":"sy8"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx4","y":"sy8"}]},{"c":"L","pts":[{"x":"x3","y":"y6"}]},{"c":"L","pts":[{"x":"sx3","y":"sy7"}]},{"c":"L","pts":[{"x":"x2","y":"y5"}]},{"c":"L","pts":[{"x":"sx2","y":"sy6"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"sx1","y":"sy5"}]},{"c":"Z"}]}]},"star24":{"av":[{"name":"adj","fmla":"val 37500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"cos wd2 900000"},{"name":"dx2","fmla":"cos wd2 1800000"},{"name":"dx3","fmla":"cos wd2 2700000"},{"name":"dx4","fmla":"val wd4"},{"name":"dx5","fmla":"cos wd2 4500000"},{"name":"dy1","fmla":"sin hd2 4500000"},{"name":"dy2","fmla":"sin hd2 3600000"},{"name":"dy3","fmla":"sin hd2 2700000"},{"name":"dy4","fmla":"val hd4"},{"name":"dy5","fmla":"sin hd2 900000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc 0 dx4"},{"name":"x5","fmla":"+- hc 0 dx5"},{"name":"x6","fmla":"+- hc dx5 0"},{"name":"x7","fmla":"+- hc dx4 0"},{"name":"x8","fmla":"+- hc dx3 0"},{"name":"x9","fmla":"+- hc dx2 0"},{"name":"x10","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc 0 dy3"},{"name":"y4","fmla":"+- vc 0 dy4"},{"name":"y5","fmla":"+- vc 0 dy5"},{"name":"y6","fmla":"+- vc dy5 0"},{"name":"y7","fmla":"+- vc dy4 0"},{"name":"y8","fmla":"+- vc dy3 0"},{"name":"y9","fmla":"+- vc dy2 0"},{"name":"y10","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 99144 100000"},{"name":"sdx2","fmla":"*/ iwd2 92388 100000"},{"name":"sdx3","fmla":"*/ iwd2 79335 100000"},{"name":"sdx4","fmla":"*/ iwd2 60876 100000"},{"name":"sdx5","fmla":"*/ iwd2 38268 100000"},{"name":"sdx6","fmla":"*/ iwd2 13053 100000"},{"name":"sdy1","fmla":"*/ ihd2 99144 100000"},{"name":"sdy2","fmla":"*/ ihd2 92388 100000"},{"name":"sdy3","fmla":"*/ ihd2 79335 100000"},{"name":"sdy4","fmla":"*/ ihd2 60876 100000"},{"name":"sdy5","fmla":"*/ ihd2 38268 100000"},{"name":"sdy6","fmla":"*/ ihd2 13053 100000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc 0 sdx3"},{"name":"sx4","fmla":"+- hc 0 sdx4"},{"name":"sx5","fmla":"+- hc 0 sdx5"},{"name":"sx6","fmla":"+- hc 0 sdx6"},{"name":"sx7","fmla":"+- hc sdx6 0"},{"name":"sx8","fmla":"+- hc sdx5 0"},{"name":"sx9","fmla":"+- hc sdx4 0"},{"name":"sx10","fmla":"+- hc sdx3 0"},{"name":"sx11","fmla":"+- hc sdx2 0"},{"name":"sx12","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc 0 sdy3"},{"name":"sy4","fmla":"+- vc 0 sdy4"},{"name":"sy5","fmla":"+- vc 0 sdy5"},{"name":"sy6","fmla":"+- vc 0 sdy6"},{"name":"sy7","fmla":"+- vc sdy6 0"},{"name":"sy8","fmla":"+- vc sdy5 0"},{"name":"sy9","fmla":"+- vc sdy4 0"},{"name":"sy10","fmla":"+- vc sdy3 0"},{"name":"sy11","fmla":"+- vc sdy2 0"},{"name":"sy12","fmla":"+- vc sdy1 0"},{"name":"idx","fmla":"cos iwd2 2700000"},{"name":"idy","fmla":"sin ihd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"ib","fmla":"+- vc idy 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy6"}]},{"c":"L","pts":[{"x":"x1","y":"y5"}]},{"c":"L","pts":[{"x":"sx2","y":"sy5"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"sx3","y":"sy4"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"sx4","y":"sy3"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"L","pts":[{"x":"sx5","y":"sy2"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"L","pts":[{"x":"sx6","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx7","y":"sy1"}]},{"c":"L","pts":[{"x":"x6","y":"y1"}]},{"c":"L","pts":[{"x":"sx8","y":"sy2"}]},{"c":"L","pts":[{"x":"x7","y":"y2"}]},{"c":"L","pts":[{"x":"sx9","y":"sy3"}]},{"c":"L","pts":[{"x":"x8","y":"y3"}]},{"c":"L","pts":[{"x":"sx10","y":"sy4"}]},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"sx11","y":"sy5"}]},{"c":"L","pts":[{"x":"x10","y":"y5"}]},{"c":"L","pts":[{"x":"sx12","y":"sy6"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx12","y":"sy7"}]},{"c":"L","pts":[{"x":"x10","y":"y6"}]},{"c":"L","pts":[{"x":"sx11","y":"sy8"}]},{"c":"L","pts":[{"x":"x9","y":"y7"}]},{"c":"L","pts":[{"x":"sx10","y":"sy9"}]},{"c":"L","pts":[{"x":"x8","y":"y8"}]},{"c":"L","pts":[{"x":"sx9","y":"sy10"}]},{"c":"L","pts":[{"x":"x7","y":"y9"}]},{"c":"L","pts":[{"x":"sx8","y":"sy11"}]},{"c":"L","pts":[{"x":"x6","y":"y10"}]},{"c":"L","pts":[{"x":"sx7","y":"sy12"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx6","y":"sy12"}]},{"c":"L","pts":[{"x":"x5","y":"y10"}]},{"c":"L","pts":[{"x":"sx5","y":"sy11"}]},{"c":"L","pts":[{"x":"x4","y":"y9"}]},{"c":"L","pts":[{"x":"sx4","y":"sy10"}]},{"c":"L","pts":[{"x":"x3","y":"y8"}]},{"c":"L","pts":[{"x":"sx3","y":"sy9"}]},{"c":"L","pts":[{"x":"x2","y":"y7"}]},{"c":"L","pts":[{"x":"sx2","y":"sy8"}]},{"c":"L","pts":[{"x":"x1","y":"y6"}]},{"c":"L","pts":[{"x":"sx1","y":"sy7"}]},{"c":"Z"}]}]},"star32":{"av":[{"name":"adj","fmla":"val 37500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"*/ wd2 98079 100000"},{"name":"dx2","fmla":"*/ wd2 92388 100000"},{"name":"dx3","fmla":"*/ wd2 83147 100000"},{"name":"dx4","fmla":"cos wd2 2700000"},{"name":"dx5","fmla":"*/ wd2 55557 100000"},{"name":"dx6","fmla":"*/ wd2 38268 100000"},{"name":"dx7","fmla":"*/ wd2 19509 100000"},{"name":"dy1","fmla":"*/ hd2 98079 100000"},{"name":"dy2","fmla":"*/ hd2 92388 100000"},{"name":"dy3","fmla":"*/ hd2 83147 100000"},{"name":"dy4","fmla":"sin hd2 2700000"},{"name":"dy5","fmla":"*/ hd2 55557 100000"},{"name":"dy6","fmla":"*/ hd2 38268 100000"},{"name":"dy7","fmla":"*/ hd2 19509 100000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc 0 dx4"},{"name":"x5","fmla":"+- hc 0 dx5"},{"name":"x6","fmla":"+- hc 0 dx6"},{"name":"x7","fmla":"+- hc 0 dx7"},{"name":"x8","fmla":"+- hc dx7 0"},{"name":"x9","fmla":"+- hc dx6 0"},{"name":"x10","fmla":"+- hc dx5 0"},{"name":"x11","fmla":"+- hc dx4 0"},{"name":"x12","fmla":"+- hc dx3 0"},{"name":"x13","fmla":"+- hc dx2 0"},{"name":"x14","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc 0 dy3"},{"name":"y4","fmla":"+- vc 0 dy4"},{"name":"y5","fmla":"+- vc 0 dy5"},{"name":"y6","fmla":"+- vc 0 dy6"},{"name":"y7","fmla":"+- vc 0 dy7"},{"name":"y8","fmla":"+- vc dy7 0"},{"name":"y9","fmla":"+- vc dy6 0"},{"name":"y10","fmla":"+- vc dy5 0"},{"name":"y11","fmla":"+- vc dy4 0"},{"name":"y12","fmla":"+- vc dy3 0"},{"name":"y13","fmla":"+- vc dy2 0"},{"name":"y14","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 99518 100000"},{"name":"sdx2","fmla":"*/ iwd2 95694 100000"},{"name":"sdx3","fmla":"*/ iwd2 88192 100000"},{"name":"sdx4","fmla":"*/ iwd2 77301 100000"},{"name":"sdx5","fmla":"*/ iwd2 63439 100000"},{"name":"sdx6","fmla":"*/ iwd2 47140 100000"},{"name":"sdx7","fmla":"*/ iwd2 29028 100000"},{"name":"sdx8","fmla":"*/ iwd2 9802 100000"},{"name":"sdy1","fmla":"*/ ihd2 99518 100000"},{"name":"sdy2","fmla":"*/ ihd2 95694 100000"},{"name":"sdy3","fmla":"*/ ihd2 88192 100000"},{"name":"sdy4","fmla":"*/ ihd2 77301 100000"},{"name":"sdy5","fmla":"*/ ihd2 63439 100000"},{"name":"sdy6","fmla":"*/ ihd2 47140 100000"},{"name":"sdy7","fmla":"*/ ihd2 29028 100000"},{"name":"sdy8","fmla":"*/ ihd2 9802 100000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc 0 sdx3"},{"name":"sx4","fmla":"+- hc 0 sdx4"},{"name":"sx5","fmla":"+- hc 0 sdx5"},{"name":"sx6","fmla":"+- hc 0 sdx6"},{"name":"sx7","fmla":"+- hc 0 sdx7"},{"name":"sx8","fmla":"+- hc 0 sdx8"},{"name":"sx9","fmla":"+- hc sdx8 0"},{"name":"sx10","fmla":"+- hc sdx7 0"},{"name":"sx11","fmla":"+- hc sdx6 0"},{"name":"sx12","fmla":"+- hc sdx5 0"},{"name":"sx13","fmla":"+- hc sdx4 0"},{"name":"sx14","fmla":"+- hc sdx3 0"},{"name":"sx15","fmla":"+- hc sdx2 0"},{"name":"sx16","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc 0 sdy3"},{"name":"sy4","fmla":"+- vc 0 sdy4"},{"name":"sy5","fmla":"+- vc 0 sdy5"},{"name":"sy6","fmla":"+- vc 0 sdy6"},{"name":"sy7","fmla":"+- vc 0 sdy7"},{"name":"sy8","fmla":"+- vc 0 sdy8"},{"name":"sy9","fmla":"+- vc sdy8 0"},{"name":"sy10","fmla":"+- vc sdy7 0"},{"name":"sy11","fmla":"+- vc sdy6 0"},{"name":"sy12","fmla":"+- vc sdy5 0"},{"name":"sy13","fmla":"+- vc sdy4 0"},{"name":"sy14","fmla":"+- vc sdy3 0"},{"name":"sy15","fmla":"+- vc sdy2 0"},{"name":"sy16","fmla":"+- vc sdy1 0"},{"name":"idx","fmla":"cos iwd2 2700000"},{"name":"idy","fmla":"sin ihd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"ib","fmla":"+- vc idy 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy8"}]},{"c":"L","pts":[{"x":"x1","y":"y7"}]},{"c":"L","pts":[{"x":"sx2","y":"sy7"}]},{"c":"L","pts":[{"x":"x2","y":"y6"}]},{"c":"L","pts":[{"x":"sx3","y":"sy6"}]},{"c":"L","pts":[{"x":"x3","y":"y5"}]},{"c":"L","pts":[{"x":"sx4","y":"sy5"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"sx5","y":"sy4"}]},{"c":"L","pts":[{"x":"x5","y":"y3"}]},{"c":"L","pts":[{"x":"sx6","y":"sy3"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"sx7","y":"sy2"}]},{"c":"L","pts":[{"x":"x7","y":"y1"}]},{"c":"L","pts":[{"x":"sx8","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx9","y":"sy1"}]},{"c":"L","pts":[{"x":"x8","y":"y1"}]},{"c":"L","pts":[{"x":"sx10","y":"sy2"}]},{"c":"L","pts":[{"x":"x9","y":"y2"}]},{"c":"L","pts":[{"x":"sx11","y":"sy3"}]},{"c":"L","pts":[{"x":"x10","y":"y3"}]},{"c":"L","pts":[{"x":"sx12","y":"sy4"}]},{"c":"L","pts":[{"x":"x11","y":"y4"}]},{"c":"L","pts":[{"x":"sx13","y":"sy5"}]},{"c":"L","pts":[{"x":"x12","y":"y5"}]},{"c":"L","pts":[{"x":"sx14","y":"sy6"}]},{"c":"L","pts":[{"x":"x13","y":"y6"}]},{"c":"L","pts":[{"x":"sx15","y":"sy7"}]},{"c":"L","pts":[{"x":"x14","y":"y7"}]},{"c":"L","pts":[{"x":"sx16","y":"sy8"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx16","y":"sy9"}]},{"c":"L","pts":[{"x":"x14","y":"y8"}]},{"c":"L","pts":[{"x":"sx15","y":"sy10"}]},{"c":"L","pts":[{"x":"x13","y":"y9"}]},{"c":"L","pts":[{"x":"sx14","y":"sy11"}]},{"c":"L","pts":[{"x":"x12","y":"y10"}]},{"c":"L","pts":[{"x":"sx13","y":"sy12"}]},{"c":"L","pts":[{"x":"x11","y":"y11"}]},{"c":"L","pts":[{"x":"sx12","y":"sy13"}]},{"c":"L","pts":[{"x":"x10","y":"y12"}]},{"c":"L","pts":[{"x":"sx11","y":"sy14"}]},{"c":"L","pts":[{"x":"x9","y":"y13"}]},{"c":"L","pts":[{"x":"sx10","y":"sy15"}]},{"c":"L","pts":[{"x":"x8","y":"y14"}]},{"c":"L","pts":[{"x":"sx9","y":"sy16"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx8","y":"sy16"}]},{"c":"L","pts":[{"x":"x7","y":"y14"}]},{"c":"L","pts":[{"x":"sx7","y":"sy15"}]},{"c":"L","pts":[{"x":"x6","y":"y13"}]},{"c":"L","pts":[{"x":"sx6","y":"sy14"}]},{"c":"L","pts":[{"x":"x5","y":"y12"}]},{"c":"L","pts":[{"x":"sx5","y":"sy13"}]},{"c":"L","pts":[{"x":"x4","y":"y11"}]},{"c":"L","pts":[{"x":"sx4","y":"sy12"}]},{"c":"L","pts":[{"x":"x3","y":"y10"}]},{"c":"L","pts":[{"x":"sx3","y":"sy11"}]},{"c":"L","pts":[{"x":"x2","y":"y9"}]},{"c":"L","pts":[{"x":"sx2","y":"sy10"}]},{"c":"L","pts":[{"x":"x1","y":"y8"}]},{"c":"L","pts":[{"x":"sx1","y":"sy9"}]},{"c":"Z"}]}]},"star4":{"av":[{"name":"adj","fmla":"val 12500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx","fmla":"cos iwd2 2700000"},{"name":"sdy","fmla":"sin ihd2 2700000"},{"name":"sx1","fmla":"+- hc 0 sdx"},{"name":"sx2","fmla":"+- hc sdx 0"},{"name":"sy1","fmla":"+- vc 0 sdy"},{"name":"sy2","fmla":"+- vc sdy 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx2","y":"sy1"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx2","y":"sy2"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx1","y":"sy2"}]},{"c":"Z"}]}]},"star5":{"av":[{"name":"adj","fmla":"val 19098"},{"name":"hf","fmla":"val 105146"},{"name":"vf","fmla":"val 110557"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"svc","fmla":"*/ vc  vf 100000"},{"name":"dx1","fmla":"cos swd2 1080000"},{"name":"dx2","fmla":"cos swd2 18360000"},{"name":"dy1","fmla":"sin shd2 1080000"},{"name":"dy2","fmla":"sin shd2 18360000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- svc 0 dy1"},{"name":"y2","fmla":"+- svc 0 dy2"},{"name":"iwd2","fmla":"*/ swd2 a 50000"},{"name":"ihd2","fmla":"*/ shd2 a 50000"},{"name":"sdx1","fmla":"cos iwd2 20520000"},{"name":"sdx2","fmla":"cos iwd2 3240000"},{"name":"sdy1","fmla":"sin ihd2 3240000"},{"name":"sdy2","fmla":"sin ihd2 20520000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc sdx2 0"},{"name":"sx4","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- svc 0 sdy1"},{"name":"sy2","fmla":"+- svc 0 sdy2"},{"name":"sy3","fmla":"+- svc ihd2 0"},{"name":"yAdj","fmla":"+- svc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"sx2","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"sx4","y":"sy2"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"hc","y":"sy3"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"sx1","y":"sy2"}]},{"c":"Z"}]}]},"star6":{"av":[{"name":"adj","fmla":"val 28868"},{"name":"hf","fmla":"val 115470"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"dx1","fmla":"cos swd2 1800000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"y2","fmla":"+- vc hd4 0"},{"name":"iwd2","fmla":"*/ swd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx2","fmla":"*/ iwd2 1 2"},{"name":"sx1","fmla":"+- hc 0 iwd2"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc sdx2 0"},{"name":"sx4","fmla":"+- hc iwd2 0"},{"name":"sdy1","fmla":"sin ihd2 3600000"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc sdy1 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"hd4"}]},{"c":"L","pts":[{"x":"sx2","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"x2","y":"hd4"}]},{"c":"L","pts":[{"x":"sx4","y":"vc"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"sx3","y":"sy2"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx2","y":"sy2"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"sx1","y":"vc"}]},{"c":"Z"}]}]},"star7":{"av":[{"name":"adj","fmla":"val 34601"},{"name":"hf","fmla":"val 102572"},{"name":"vf","fmla":"val 105210"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"swd2","fmla":"*/ wd2 hf 100000"},{"name":"shd2","fmla":"*/ hd2 vf 100000"},{"name":"svc","fmla":"*/ vc  vf 100000"},{"name":"dx1","fmla":"*/ swd2 97493 100000"},{"name":"dx2","fmla":"*/ swd2 78183 100000"},{"name":"dx3","fmla":"*/ swd2 43388 100000"},{"name":"dy1","fmla":"*/ shd2 62349 100000"},{"name":"dy2","fmla":"*/ shd2 22252 100000"},{"name":"dy3","fmla":"*/ shd2 90097 100000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc 0 dx3"},{"name":"x4","fmla":"+- hc dx3 0"},{"name":"x5","fmla":"+- hc dx2 0"},{"name":"x6","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- svc 0 dy1"},{"name":"y2","fmla":"+- svc dy2 0"},{"name":"y3","fmla":"+- svc dy3 0"},{"name":"iwd2","fmla":"*/ swd2 a 50000"},{"name":"ihd2","fmla":"*/ shd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 97493 100000"},{"name":"sdx2","fmla":"*/ iwd2 78183 100000"},{"name":"sdx3","fmla":"*/ iwd2 43388 100000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc 0 sdx3"},{"name":"sx4","fmla":"+- hc sdx3 0"},{"name":"sx5","fmla":"+- hc sdx2 0"},{"name":"sx6","fmla":"+- hc sdx1 0"},{"name":"sdy1","fmla":"*/ ihd2 90097 100000"},{"name":"sdy2","fmla":"*/ ihd2 22252 100000"},{"name":"sdy3","fmla":"*/ ihd2 62349 100000"},{"name":"sy1","fmla":"+- svc 0 sdy1"},{"name":"sy2","fmla":"+- svc 0 sdy2"},{"name":"sy3","fmla":"+- svc sdy3 0"},{"name":"sy4","fmla":"+- svc ihd2 0"},{"name":"yAdj","fmla":"+- svc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"sx1","y":"sy2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx4","y":"sy1"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"L","pts":[{"x":"sx6","y":"sy2"}]},{"c":"L","pts":[{"x":"x6","y":"y2"}]},{"c":"L","pts":[{"x":"sx5","y":"sy3"}]},{"c":"L","pts":[{"x":"x4","y":"y3"}]},{"c":"L","pts":[{"x":"hc","y":"sy4"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"sx2","y":"sy3"}]},{"c":"Z"}]}]},"star8":{"av":[{"name":"adj","fmla":"val 37500"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dx1","fmla":"cos wd2 2700000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"dy1","fmla":"sin hd2 2700000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"iwd2","fmla":"*/ wd2 a 50000"},{"name":"ihd2","fmla":"*/ hd2 a 50000"},{"name":"sdx1","fmla":"*/ iwd2 92388 100000"},{"name":"sdx2","fmla":"*/ iwd2 38268 100000"},{"name":"sdy1","fmla":"*/ ihd2 92388 100000"},{"name":"sdy2","fmla":"*/ ihd2 38268 100000"},{"name":"sx1","fmla":"+- hc 0 sdx1"},{"name":"sx2","fmla":"+- hc 0 sdx2"},{"name":"sx3","fmla":"+- hc sdx2 0"},{"name":"sx4","fmla":"+- hc sdx1 0"},{"name":"sy1","fmla":"+- vc 0 sdy1"},{"name":"sy2","fmla":"+- vc 0 sdy2"},{"name":"sy3","fmla":"+- vc sdy2 0"},{"name":"sy4","fmla":"+- vc sdy1 0"},{"name":"yAdj","fmla":"+- vc 0 ihd2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"sx1","y":"sy2"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"sx2","y":"sy1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"sx3","y":"sy1"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"sx4","y":"sy2"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"sx4","y":"sy3"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"sx3","y":"sy4"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"sx2","y":"sy4"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"L","pts":[{"x":"sx1","y":"sy3"}]},{"c":"Z"}]}]},"straightConnector1":{"paths":[{"fill":"none","cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"stripedRightArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 84375 w ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"x4","fmla":"*/ ss 5 32"},{"name":"dx5","fmla":"*/ ss a2 100000"},{"name":"x5","fmla":"+- r 0 dx5"},{"name":"dy1","fmla":"*/ h a1 200000"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"y2","fmla":"+- vc dy1 0"},{"name":"dx6","fmla":"*/ dy1 dx5 hd2"},{"name":"x6","fmla":"+- r 0 dx6"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"ssd32","y":"y1"}]},{"c":"L","pts":[{"x":"ssd32","y":"y2"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"ssd16","y":"y1"}]},{"c":"L","pts":[{"x":"ssd8","y":"y1"}]},{"c":"L","pts":[{"x":"ssd8","y":"y2"}]},{"c":"L","pts":[{"x":"ssd16","y":"y2"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x5","y":"y1"}]},{"c":"L","pts":[{"x":"x5","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x5","y":"b"}]},{"c":"L","pts":[{"x":"x5","y":"y2"}]},{"c":"L","pts":[{"x":"x4","y":"y2"}]},{"c":"Z"}]}]},"sun":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 12500 adj 46875"},{"name":"g0","fmla":"+- 50000 0 a"},{"name":"g1","fmla":"*/ g0 30274 32768"},{"name":"g2","fmla":"*/ g0 12540 32768"},{"name":"g3","fmla":"+- g1 50000 0"},{"name":"g4","fmla":"+- g2 50000 0"},{"name":"g5","fmla":"+- 50000 0 g1"},{"name":"g6","fmla":"+- 50000 0 g2"},{"name":"g7","fmla":"*/ g0 23170 32768"},{"name":"g8","fmla":"+- 50000 g7 0"},{"name":"g9","fmla":"+- 50000 0 g7"},{"name":"g10","fmla":"*/ g5 3 4"},{"name":"g11","fmla":"*/ g6 3 4"},{"name":"g12","fmla":"+- g10 3662 0"},{"name":"g13","fmla":"+- g11 3662 0"},{"name":"g14","fmla":"+- g11 12500 0"},{"name":"g15","fmla":"+- 100000 0 g10"},{"name":"g16","fmla":"+- 100000 0 g12"},{"name":"g17","fmla":"+- 100000 0 g13"},{"name":"g18","fmla":"+- 100000 0 g14"},{"name":"ox1","fmla":"*/ w 18436 21600"},{"name":"oy1","fmla":"*/ h 3163 21600"},{"name":"ox2","fmla":"*/ w 3163 21600"},{"name":"oy2","fmla":"*/ h 18436 21600"},{"name":"x8","fmla":"*/ w g8 100000"},{"name":"x9","fmla":"*/ w g9 100000"},{"name":"x10","fmla":"*/ w g10 100000"},{"name":"x12","fmla":"*/ w g12 100000"},{"name":"x13","fmla":"*/ w g13 100000"},{"name":"x14","fmla":"*/ w g14 100000"},{"name":"x15","fmla":"*/ w g15 100000"},{"name":"x16","fmla":"*/ w g16 100000"},{"name":"x17","fmla":"*/ w g17 100000"},{"name":"x18","fmla":"*/ w g18 100000"},{"name":"x19","fmla":"*/ w a 100000"},{"name":"wR","fmla":"*/ w g0 100000"},{"name":"hR","fmla":"*/ h g0 100000"},{"name":"y8","fmla":"*/ h g8 100000"},{"name":"y9","fmla":"*/ h g9 100000"},{"name":"y10","fmla":"*/ h g10 100000"},{"name":"y12","fmla":"*/ h g12 100000"},{"name":"y13","fmla":"*/ h g13 100000"},{"name":"y14","fmla":"*/ h g14 100000"},{"name":"y15","fmla":"*/ h g15 100000"},{"name":"y16","fmla":"*/ h g16 100000"},{"name":"y17","fmla":"*/ h g17 100000"},{"name":"y18","fmla":"*/ h g18 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"r","y":"vc"}]},{"c":"L","pts":[{"x":"x15","y":"y18"}]},{"c":"L","pts":[{"x":"x15","y":"y14"}]},{"c":"Z"},{"c":"M","pts":[{"x":"ox1","y":"oy1"}]},{"c":"L","pts":[{"x":"x16","y":"y13"}]},{"c":"L","pts":[{"x":"x17","y":"y12"}]},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x18","y":"y10"}]},{"c":"L","pts":[{"x":"x14","y":"y10"}]},{"c":"Z"},{"c":"M","pts":[{"x":"ox2","y":"oy1"}]},{"c":"L","pts":[{"x":"x13","y":"y12"}]},{"c":"L","pts":[{"x":"x12","y":"y13"}]},{"c":"Z"},{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"x10","y":"y14"}]},{"c":"L","pts":[{"x":"x10","y":"y18"}]},{"c":"Z"},{"c":"M","pts":[{"x":"ox2","y":"oy2"}]},{"c":"L","pts":[{"x":"x12","y":"y17"}]},{"c":"L","pts":[{"x":"x13","y":"y16"}]},{"c":"Z"},{"c":"M","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"x14","y":"y15"}]},{"c":"L","pts":[{"x":"x18","y":"y15"}]},{"c":"Z"},{"c":"M","pts":[{"x":"ox1","y":"oy2"}]},{"c":"L","pts":[{"x":"x17","y":"y16"}]},{"c":"L","pts":[{"x":"x16","y":"y17"}]},{"c":"Z"},{"c":"M","pts":[{"x":"x19","y":"vc"}]},{"c":"A","wR":"wR","hR":"hR","stAng":"cd2","swAng":"21600000"},{"c":"Z"}]}]},"swooshArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 16667"}],"gd":[{"name":"a1","fmla":"pin 1 adj1 75000"},{"name":"maxAdj2","fmla":"*/ 70000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"ad1","fmla":"*/ h a1 100000"},{"name":"ad2","fmla":"*/ ss a2 100000"},{"name":"xB","fmla":"+- r 0 ad2"},{"name":"yB","fmla":"+- t ssd8 0"},{"name":"alfa","fmla":"*/ cd4 1 14"},{"name":"dx0","fmla":"tan ssd8 alfa"},{"name":"xC","fmla":"+- xB 0 dx0"},{"name":"dx1","fmla":"tan ad1 alfa"},{"name":"yF","fmla":"+- yB ad1 0"},{"name":"xF","fmla":"+- xB dx1 0"},{"name":"xE","fmla":"+- xF dx0 0"},{"name":"yE","fmla":"+- yF ssd8 0"},{"name":"dy2","fmla":"+- yE 0 t"},{"name":"dy22","fmla":"*/ dy2 1 2"},{"name":"dy3","fmla":"*/ h 1 20"},{"name":"yD","fmla":"+- t dy22 dy3"},{"name":"dy4","fmla":"*/ hd6 1 1"},{"name":"yP1","fmla":"+- hd6 dy4 0"},{"name":"xP1","fmla":"val wd6"},{"name":"dy5","fmla":"*/ hd6 1 2"},{"name":"yP2","fmla":"+- yF dy5 0"},{"name":"xP2","fmla":"val wd4"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"Q","pts":[{"x":"xP1","y":"yP1"},{"x":"xB","y":"yB"}]},{"c":"L","pts":[{"x":"xC","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"yD"}]},{"c":"L","pts":[{"x":"xE","y":"yE"}]},{"c":"L","pts":[{"x":"xF","y":"yF"}]},{"c":"Q","pts":[{"x":"xP2","y":"yP2"},{"x":"l","y":"b"}]},{"c":"Z"}]}]},"teardrop":{"av":[{"name":"adj","fmla":"val 100000"}],"gd":[{"name":"a","fmla":"pin 0 adj 200000"},{"name":"r2","fmla":"sqrt 2"},{"name":"tw","fmla":"*/ wd2 r2 1"},{"name":"th","fmla":"*/ hd2 r2 1"},{"name":"sw","fmla":"*/ tw a 100000"},{"name":"sh","fmla":"*/ th a 100000"},{"name":"dx1","fmla":"cos sw 2700000"},{"name":"dy1","fmla":"sin sh 2700000"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc 0 dy1"},{"name":"x2","fmla":"+/ hc x1 2"},{"name":"y2","fmla":"+/ vc y1 2"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd2","swAng":"cd4"},{"c":"Q","pts":[{"x":"x2","y":"t"},{"x":"x1","y":"y1"}]},{"c":"Q","pts":[{"x":"r","y":"y2"},{"x":"r","y":"vc"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"wd2","hR":"hd2","stAng":"cd4","swAng":"cd4"},{"c":"Z"}]}]},"trapezoid":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"maxAdj","fmla":"*/ 50000 w ss"},{"name":"a","fmla":"pin 0 adj maxAdj"},{"name":"x1","fmla":"*/ ss a 200000"},{"name":"x2","fmla":"*/ ss a 100000"},{"name":"x3","fmla":"+- r 0 x2"},{"name":"x4","fmla":"+- r 0 x1"},{"name":"il","fmla":"*/ wd3 a maxAdj"},{"name":"it","fmla":"*/ hd3 a maxAdj"},{"name":"ir","fmla":"+- r 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"x3","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"triangle":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 100000"},{"name":"x1","fmla":"*/ w a 200000"},{"name":"x2","fmla":"*/ w a 100000"},{"name":"x3","fmla":"+- x1 wd2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"Z"}]}]},"upArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 64977"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 100000 h ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss h"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dx1","fmla":"*/ ss a2 100000"},{"name":"dx2","fmla":"*/ ss a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"*/ ss a3 100000"},{"name":"dy2","fmla":"*/ h a4 100000"},{"name":"y2","fmla":"+- b 0 dy2"},{"name":"y3","fmla":"+/ y2 b 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"Z"}]}]},"upDownArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 h ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"y2","fmla":"*/ ss a2 100000"},{"name":"y3","fmla":"+- b 0 y2"},{"name":"dx1","fmla":"*/ w a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"dy1","fmla":"*/ x1 y2 wd2"},{"name":"y1","fmla":"+- y2 0 dy1"},{"name":"y4","fmla":"+- y3 dy1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y3"}]},{"c":"L","pts":[{"x":"x1","y":"y2"}]},{"c":"Z"}]}]},"upDownArrowCallout":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 48123"}],"gd":[{"name":"maxAdj2","fmla":"*/ 50000 w ss"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"maxAdj3","fmla":"*/ 50000 h ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q2","fmla":"*/ a3 ss hd2"},{"name":"maxAdj4","fmla":"+- 100000 0 q2"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"dx1","fmla":"*/ ss a2 100000"},{"name":"dx2","fmla":"*/ ss a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc 0 dx2"},{"name":"x3","fmla":"+- hc dx2 0"},{"name":"x4","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"*/ ss a3 100000"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"dy2","fmla":"*/ h a4 200000"},{"name":"y2","fmla":"+- vc 0 dy2"},{"name":"y3","fmla":"+- vc dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y2"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"x4","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y1"}]},{"c":"L","pts":[{"x":"x3","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y3"}]},{"c":"L","pts":[{"x":"x3","y":"y4"}]},{"c":"L","pts":[{"x":"x4","y":"y4"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"x1","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y4"}]},{"c":"L","pts":[{"x":"x2","y":"y3"}]},{"c":"L","pts":[{"x":"l","y":"y3"}]},{"c":"Z"}]}]},"uturnArrow":{"av":[{"name":"adj1","fmla":"val 25000"},{"name":"adj2","fmla":"val 25000"},{"name":"adj3","fmla":"val 25000"},{"name":"adj4","fmla":"val 43750"},{"name":"adj5","fmla":"val 75000"}],"gd":[{"name":"a2","fmla":"pin 0 adj2 25000"},{"name":"maxAdj1","fmla":"*/ a2 2 1"},{"name":"a1","fmla":"pin 0 adj1 maxAdj1"},{"name":"q2","fmla":"*/ a1 ss h"},{"name":"q3","fmla":"+- 100000 0 q2"},{"name":"maxAdj3","fmla":"*/ q3 h ss"},{"name":"a3","fmla":"pin 0 adj3 maxAdj3"},{"name":"q1","fmla":"+- a3 a1 0"},{"name":"minAdj5","fmla":"*/ q1 ss h"},{"name":"a5","fmla":"pin minAdj5 adj5 100000"},{"name":"th","fmla":"*/ ss a1 100000"},{"name":"aw2","fmla":"*/ ss a2 100000"},{"name":"th2","fmla":"*/ th 1 2"},{"name":"dh2","fmla":"+- aw2 0 th2"},{"name":"y5","fmla":"*/ h a5 100000"},{"name":"ah","fmla":"*/ ss a3 100000"},{"name":"y4","fmla":"+- y5 0 ah"},{"name":"x9","fmla":"+- r 0 dh2"},{"name":"bw","fmla":"*/ x9 1 2"},{"name":"bs","fmla":"min bw y4"},{"name":"maxAdj4","fmla":"*/ bs 100000 ss"},{"name":"a4","fmla":"pin 0 adj4 maxAdj4"},{"name":"bd","fmla":"*/ ss a4 100000"},{"name":"bd3","fmla":"+- bd 0 th"},{"name":"bd2","fmla":"max bd3 0"},{"name":"x3","fmla":"+- th bd2 0"},{"name":"x8","fmla":"+- r 0 aw2"},{"name":"x6","fmla":"+- x8 0 aw2"},{"name":"x7","fmla":"+- x6 dh2 0"},{"name":"x4","fmla":"+- x9 0 bd"},{"name":"x5","fmla":"+- x7 0 bd2"},{"name":"cx","fmla":"+/ th x7 2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"bd"}]},{"c":"A","wR":"bd","hR":"bd","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x4","y":"t"}]},{"c":"A","wR":"bd","hR":"bd","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"x9","y":"y4"}]},{"c":"L","pts":[{"x":"r","y":"y4"}]},{"c":"L","pts":[{"x":"x8","y":"y5"}]},{"c":"L","pts":[{"x":"x6","y":"y4"}]},{"c":"L","pts":[{"x":"x7","y":"y4"}]},{"c":"L","pts":[{"x":"x7","y":"x3"}]},{"c":"A","wR":"bd2","hR":"bd2","stAng":"0","swAng":"-5400000"},{"c":"L","pts":[{"x":"x3","y":"th"}]},{"c":"A","wR":"bd2","hR":"bd2","stAng":"3cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"th","y":"b"}]},{"c":"Z"}]}]},"verticalScroll":{"av":[{"name":"adj","fmla":"val 12500"}],"gd":[{"name":"a","fmla":"pin 0 adj 25000"},{"name":"ch","fmla":"*/ ss a 100000"},{"name":"ch2","fmla":"*/ ch 1 2"},{"name":"ch4","fmla":"*/ ch 1 4"},{"name":"x3","fmla":"+- ch ch2 0"},{"name":"x4","fmla":"+- ch ch 0"},{"name":"x6","fmla":"+- r 0 ch"},{"name":"x7","fmla":"+- r 0 ch2"},{"name":"x5","fmla":"+- x6 0 ch2"},{"name":"y3","fmla":"+- b 0 ch"},{"name":"y4","fmla":"+- b 0 ch2"}],"paths":[{"stroke":"false","cmds":[{"c":"M","pts":[{"x":"ch2","y":"b"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"ch2","y":"y4"}]},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd4","swAng":"-10800000"},{"c":"L","pts":[{"x":"ch","y":"y3"}]},{"c":"L","pts":[{"x":"ch","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x7","y":"t"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x6","y":"ch"}]},{"c":"L","pts":[{"x":"x6","y":"y4"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"Z"},{"c":"M","pts":[{"x":"x4","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd4","swAng":"cd2"},{"c":"Z"}]},{"fill":"darkenLess","stroke":"false","cmds":[{"c":"M","pts":[{"x":"x4","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd4","swAng":"cd2"},{"c":"Z"},{"c":"M","pts":[{"x":"ch","y":"y4"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"3cd4"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"3cd4","swAng":"cd2"},{"c":"Z"}]},{"fill":"none","cmds":[{"c":"M","pts":[{"x":"ch","y":"y3"}]},{"c":"L","pts":[{"x":"ch","y":"ch2"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x7","y":"t"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x6","y":"ch"}]},{"c":"L","pts":[{"x":"x6","y":"y4"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"ch2","y":"b"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"cd2"},{"c":"Z"},{"c":"M","pts":[{"x":"x3","y":"t"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"3cd4","swAng":"cd2"},{"c":"A","wR":"ch4","hR":"ch4","stAng":"cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"x4","y":"ch2"}]},{"c":"M","pts":[{"x":"x6","y":"ch"}]},{"c":"L","pts":[{"x":"x3","y":"ch"}]},{"c":"M","pts":[{"x":"ch2","y":"y3"}]},{"c":"A","wR":"ch4","hR":"ch4","stAng":"3cd4","swAng":"cd2"},{"c":"L","pts":[{"x":"ch","y":"y4"}]},{"c":"M","pts":[{"x":"ch2","y":"b"}]},{"c":"A","wR":"ch2","hR":"ch2","stAng":"cd4","swAng":"-5400000"},{"c":"L","pts":[{"x":"ch","y":"y3"}]}]}]},"wave":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 20000"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"dx1","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs dx1"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx5","fmla":"?: of2 of2 0"},{"name":"x5","fmla":"+- r 0 dx5"},{"name":"dx3","fmla":"+/ dx2 x5 3"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"x4","fmla":"+/ x3 x5 2"},{"name":"x6","fmla":"+- l dx5 0"},{"name":"x10","fmla":"+- r dx2 0"},{"name":"x7","fmla":"+- x6 dx3 0"},{"name":"x8","fmla":"+/ x7 x10 2"},{"name":"x9","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc dx1 0"},{"name":"xAdj2","fmla":"+- hc 0 dx1"},{"name":"il","fmla":"max x2 x6"},{"name":"ir","fmla":"min x5 x10"},{"name":"it","fmla":"*/ h a1 50000"},{"name":"ib","fmla":"+- b 0 it"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y2"},{"x":"x4","y":"y3"},{"x":"x5","y":"y1"}]},{"c":"L","pts":[{"x":"x10","y":"y4"}]},{"c":"C","pts":[{"x":"x8","y":"y6"},{"x":"x7","y":"y5"},{"x":"x6","y":"y4"}]},{"c":"Z"}]}]},"wedgeEllipseCallout":{"av":[{"name":"adj1","fmla":"val -20833"},{"name":"adj2","fmla":"val 62500"}],"gd":[{"name":"dxPos","fmla":"*/ w adj1 100000"},{"name":"dyPos","fmla":"*/ h adj2 100000"},{"name":"xPos","fmla":"+- hc dxPos 0"},{"name":"yPos","fmla":"+- vc dyPos 0"},{"name":"sdx","fmla":"*/ dxPos h 1"},{"name":"sdy","fmla":"*/ dyPos w 1"},{"name":"pang","fmla":"at2 sdx sdy"},{"name":"stAng","fmla":"+- pang 660000 0"},{"name":"enAng","fmla":"+- pang 0 660000"},{"name":"dx1","fmla":"cos wd2 stAng"},{"name":"dy1","fmla":"sin hd2 stAng"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"dx2","fmla":"cos wd2 enAng"},{"name":"dy2","fmla":"sin hd2 enAng"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"stAng1","fmla":"at2 dx1 dy1"},{"name":"enAng1","fmla":"at2 dx2 dy2"},{"name":"swAng1","fmla":"+- enAng1 0 stAng1"},{"name":"swAng2","fmla":"+- swAng1 21600000 0"},{"name":"swAng","fmla":"?: swAng1 swAng1 swAng2"},{"name":"idx","fmla":"cos wd2 2700000"},{"name":"idy","fmla":"sin hd2 2700000"},{"name":"il","fmla":"+- hc 0 idx"},{"name":"ir","fmla":"+- hc idx 0"},{"name":"it","fmla":"+- vc 0 idy"},{"name":"ib","fmla":"+- vc idy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"xPos","y":"yPos"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng1","swAng":"swAng"},{"c":"Z"}]}]},"wedgeRectCallout":{"av":[{"name":"adj1","fmla":"val -20833"},{"name":"adj2","fmla":"val 62500"}],"gd":[{"name":"dxPos","fmla":"*/ w adj1 100000"},{"name":"dyPos","fmla":"*/ h adj2 100000"},{"name":"xPos","fmla":"+- hc dxPos 0"},{"name":"yPos","fmla":"+- vc dyPos 0"},{"name":"dx","fmla":"+- xPos 0 hc"},{"name":"dy","fmla":"+- yPos 0 vc"},{"name":"dq","fmla":"*/ dxPos h w"},{"name":"ady","fmla":"abs dyPos"},{"name":"adq","fmla":"abs dq"},{"name":"dz","fmla":"+- ady 0 adq"},{"name":"xg1","fmla":"?: dxPos 7 2"},{"name":"xg2","fmla":"?: dxPos 10 5"},{"name":"x1","fmla":"*/ w xg1 12"},{"name":"x2","fmla":"*/ w xg2 12"},{"name":"yg1","fmla":"?: dyPos 7 2"},{"name":"yg2","fmla":"?: dyPos 10 5"},{"name":"y1","fmla":"*/ h yg1 12"},{"name":"y2","fmla":"*/ h yg2 12"},{"name":"t1","fmla":"?: dxPos l xPos"},{"name":"xl","fmla":"?: dz l t1"},{"name":"t2","fmla":"?: dyPos x1 xPos"},{"name":"xt","fmla":"?: dz t2 x1"},{"name":"t3","fmla":"?: dxPos xPos r"},{"name":"xr","fmla":"?: dz r t3"},{"name":"t4","fmla":"?: dyPos xPos x1"},{"name":"xb","fmla":"?: dz t4 x1"},{"name":"t5","fmla":"?: dxPos y1 yPos"},{"name":"yl","fmla":"?: dz y1 t5"},{"name":"t6","fmla":"?: dyPos t yPos"},{"name":"yt","fmla":"?: dz t6 t"},{"name":"t7","fmla":"?: dxPos yPos y1"},{"name":"yr","fmla":"?: dz y1 t7"},{"name":"t8","fmla":"?: dyPos yPos b"},{"name":"yb","fmla":"?: dz t8 b"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"xt","y":"yt"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"xr","y":"yr"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"xb","y":"yb"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"xl","y":"yl"}]},{"c":"L","pts":[{"x":"l","y":"y1"}]},{"c":"Z"}]}]},"wedgeRoundRectCallout":{"av":[{"name":"adj1","fmla":"val -20833"},{"name":"adj2","fmla":"val 62500"},{"name":"adj3","fmla":"val 16667"}],"gd":[{"name":"dxPos","fmla":"*/ w adj1 100000"},{"name":"dyPos","fmla":"*/ h adj2 100000"},{"name":"xPos","fmla":"+- hc dxPos 0"},{"name":"yPos","fmla":"+- vc dyPos 0"},{"name":"dq","fmla":"*/ dxPos h w"},{"name":"ady","fmla":"abs dyPos"},{"name":"adq","fmla":"abs dq"},{"name":"dz","fmla":"+- ady 0 adq"},{"name":"xg1","fmla":"?: dxPos 7 2"},{"name":"xg2","fmla":"?: dxPos 10 5"},{"name":"x1","fmla":"*/ w xg1 12"},{"name":"x2","fmla":"*/ w xg2 12"},{"name":"yg1","fmla":"?: dyPos 7 2"},{"name":"yg2","fmla":"?: dyPos 10 5"},{"name":"y1","fmla":"*/ h yg1 12"},{"name":"y2","fmla":"*/ h yg2 12"},{"name":"t1","fmla":"?: dxPos l xPos"},{"name":"xl","fmla":"?: dz l t1"},{"name":"t2","fmla":"?: dyPos x1 xPos"},{"name":"xt","fmla":"?: dz t2 x1"},{"name":"t3","fmla":"?: dxPos xPos r"},{"name":"xr","fmla":"?: dz r t3"},{"name":"t4","fmla":"?: dyPos xPos x1"},{"name":"xb","fmla":"?: dz t4 x1"},{"name":"t5","fmla":"?: dxPos y1 yPos"},{"name":"yl","fmla":"?: dz y1 t5"},{"name":"t6","fmla":"?: dyPos t yPos"},{"name":"yt","fmla":"?: dz t6 t"},{"name":"t7","fmla":"?: dxPos yPos y1"},{"name":"yr","fmla":"?: dz y1 t7"},{"name":"t8","fmla":"?: dyPos yPos b"},{"name":"yb","fmla":"?: dz t8 b"},{"name":"u1","fmla":"*/ ss adj3 100000"},{"name":"u2","fmla":"+- r 0 u1"},{"name":"v2","fmla":"+- b 0 u1"},{"name":"il","fmla":"*/ u1 29289 100000"},{"name":"ir","fmla":"+- r 0 il"},{"name":"ib","fmla":"+- b 0 il"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"u1"}]},{"c":"A","wR":"u1","hR":"u1","stAng":"cd2","swAng":"cd4"},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"xt","y":"yt"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"u2","y":"t"}]},{"c":"A","wR":"u1","hR":"u1","stAng":"3cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"xr","y":"yr"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"v2"}]},{"c":"A","wR":"u1","hR":"u1","stAng":"0","swAng":"cd4"},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"xb","y":"yb"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"u1","y":"b"}]},{"c":"A","wR":"u1","hR":"u1","stAng":"cd4","swAng":"cd4"},{"c":"L","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"xl","y":"yl"}]},{"c":"L","pts":[{"x":"l","y":"y1"}]},{"c":"Z"}]}]},"textArchDown":{"av":[{"name":"adj","fmla":"val 0"}],"gd":[{"name":"adval","fmla":"pin 0 adj 21599999"},{"name":"v1","fmla":"+- 10800000 0 adval"},{"name":"v2","fmla":"+- 32400000 0 adval"},{"name":"nv1","fmla":"+- 0 0 v1"},{"name":"stAng","fmla":"?: nv1 v2 v1"},{"name":"w1","fmla":"+- 5400000 0 adval"},{"name":"w2","fmla":"+- 16200000 0 adval"},{"name":"d1","fmla":"+- adval 0 stAng"},{"name":"d2","fmla":"+- d1 0 21600000"},{"name":"v3","fmla":"+- 0 0 10800000"},{"name":"c2","fmla":"?: w2 d1 d2"},{"name":"c1","fmla":"?: v1 d2 c2"},{"name":"c0","fmla":"?: w1 d1 c1"},{"name":"swAng","fmla":"?: stAng c0 v3"},{"name":"wt1","fmla":"sin wd2 adj"},{"name":"ht1","fmla":"cos hd2 adj"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"wt2","fmla":"sin wd2 stAng"},{"name":"ht2","fmla":"cos hd2 stAng"},{"name":"dx2","fmla":"cat2 wd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 hd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"}]}]},"textArchDownPour":{"av":[{"name":"adj1","fmla":"val 0"},{"name":"adj2","fmla":"val 25000"}],"gd":[{"name":"adval","fmla":"pin 0 adj1 21599999"},{"name":"v1","fmla":"+- 10800000 0 adval"},{"name":"v2","fmla":"+- 32400000 0 adval"},{"name":"nv1","fmla":"+- 0 0 v1"},{"name":"stAng","fmla":"?: nv1 v2 v1"},{"name":"w1","fmla":"+- 5400000 0 adval"},{"name":"w2","fmla":"+- 16200000 0 adval"},{"name":"d1","fmla":"+- adval 0 stAng"},{"name":"d2","fmla":"+- d1 0 21600000"},{"name":"v3","fmla":"+- 0 0 10800000"},{"name":"c2","fmla":"?: w2 d1 d2"},{"name":"c1","fmla":"?: v1 d2 c2"},{"name":"c0","fmla":"?: w1 d1 c1"},{"name":"swAng","fmla":"?: stAng c0 v3"},{"name":"wt1","fmla":"sin wd2 stAng"},{"name":"ht1","fmla":"cos hd2 stAng"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"adval2","fmla":"pin 0 adj2 99000"},{"name":"ratio","fmla":"*/ adval2 1 100000"},{"name":"iwd2","fmla":"*/ wd2 ratio 1"},{"name":"ihd2","fmla":"*/ hd2 ratio 1"},{"name":"wt2","fmla":"sin iwd2 adval"},{"name":"ht2","fmla":"cos ihd2 adval"},{"name":"dx2","fmla":"cat2 iwd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 ihd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"wt3","fmla":"sin iwd2 stAng"},{"name":"ht3","fmla":"cos ihd2 stAng"},{"name":"dx3","fmla":"cat2 iwd2 ht3 wt3"},{"name":"dy3","fmla":"sat2 ihd2 ht3 wt3"},{"name":"x3","fmla":"+- hc dx3 0"},{"name":"y3","fmla":"+- vc dy3 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x3","y":"y3"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"stAng","swAng":"swAng"}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stAng","swAng":"swAng"}]}]},"textArchUp":{"av":[{"name":"adj","fmla":"val cd2"}],"gd":[{"name":"adval","fmla":"pin 0 adj 21599999"},{"name":"v1","fmla":"+- 10800000 0 adval"},{"name":"v2","fmla":"+- 32400000 0 adval"},{"name":"end","fmla":"?: v1 v1 v2"},{"name":"w1","fmla":"+- 5400000 0 adval"},{"name":"w2","fmla":"+- 16200000 0 adval"},{"name":"d1","fmla":"+- end 0 adval"},{"name":"d2","fmla":"+- 21600000 d1 0"},{"name":"c2","fmla":"?: w2 d1 d2"},{"name":"c1","fmla":"?: v1 d2 c2"},{"name":"swAng","fmla":"?: w1 d1 c1"},{"name":"wt1","fmla":"sin wd2 adj"},{"name":"ht1","fmla":"cos hd2 adj"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"adval","swAng":"swAng"}]}]},"textArchUpPour":{"av":[{"name":"adj1","fmla":"val cd2"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"adval","fmla":"pin 0 adj1 21599999"},{"name":"v1","fmla":"+- 10800000 0 adval"},{"name":"v2","fmla":"+- 32400000 0 adval"},{"name":"end","fmla":"?: v1 v1 v2"},{"name":"w1","fmla":"+- 5400000 0 adval"},{"name":"w2","fmla":"+- 16200000 0 adval"},{"name":"d1","fmla":"+- end 0 adval"},{"name":"d2","fmla":"+- 21600000 d1 0"},{"name":"c2","fmla":"?: w2 d1 d2"},{"name":"c1","fmla":"?: v1 d2 c2"},{"name":"swAng","fmla":"?: w1 d1 c1"},{"name":"wt1","fmla":"sin wd2 adval"},{"name":"ht1","fmla":"cos hd2 adval"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"adval2","fmla":"pin 0 adj2 99000"},{"name":"ratio","fmla":"*/ adval2 1 100000"},{"name":"iwd2","fmla":"*/ wd2 ratio 1"},{"name":"ihd2","fmla":"*/ hd2 ratio 1"},{"name":"wt2","fmla":"sin iwd2 adval"},{"name":"ht2","fmla":"cos ihd2 adval"},{"name":"dx2","fmla":"cat2 iwd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 ihd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"adval","swAng":"swAng"}]},{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"adval","swAng":"swAng"}]}]},"textButton":{"av":[{"name":"adj","fmla":"val 10800000"}],"gd":[{"name":"adval","fmla":"pin 0 adj 21599999"},{"name":"bot","fmla":"+- 5400000 0 adval"},{"name":"lef","fmla":"+- 10800000 0 adval"},{"name":"top","fmla":"+- 16200000 0 adval"},{"name":"rig","fmla":"+- 21600000 0 adval"},{"name":"c3","fmla":"?: top adval 0"},{"name":"c2","fmla":"?: lef 10800000 c3"},{"name":"c1","fmla":"?: bot rig c2"},{"name":"stAng","fmla":"?: adval c1 0"},{"name":"w1","fmla":"+- 21600000 0 stAng"},{"name":"stAngB","fmla":"?: stAng w1 0"},{"name":"td1","fmla":"*/ bot 2 1"},{"name":"td2","fmla":"*/ top 2 1"},{"name":"ntd2","fmla":"+- 0 0 td2"},{"name":"w2","fmla":"+- 0 0 10800000"},{"name":"c6","fmla":"?: top ntd2 w2"},{"name":"c5","fmla":"?: lef 10800000 c6"},{"name":"c4","fmla":"?: bot td1 c5"},{"name":"v1","fmla":"?: adval c4 10800000"},{"name":"swAngT","fmla":"+- 0 0 v1"},{"name":"stT","fmla":"?: lef stAngB stAng"},{"name":"stB","fmla":"?: lef stAng stAngB"},{"name":"swT","fmla":"?: lef v1 swAngT"},{"name":"swB","fmla":"?: lef swAngT v1"},{"name":"wt1","fmla":"sin wd2 stT"},{"name":"ht1","fmla":"cos hd2 stT"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"wt2","fmla":"sin wd2 stB"},{"name":"ht2","fmla":"cos hd2 stB"},{"name":"dx2","fmla":"cat2 wd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 hd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"wt3","fmla":"sin wd2 adj"},{"name":"ht3","fmla":"cos hd2 adj"},{"name":"dx3","fmla":"cat2 wd2 ht3 wt3"},{"name":"dy3","fmla":"sat2 hd2 ht3 wt3"},{"name":"x3","fmla":"+- hc dx3 0"},{"name":"y3","fmla":"+- vc dy3 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stT","swAng":"swT"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"vc"}]},{"c":"L","pts":[{"x":"r","y":"vc"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stB","swAng":"swB"}]}]},"textButtonPour":{"av":[{"name":"adj1","fmla":"val cd2"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"adval","fmla":"pin 0 adj1 21599999"},{"name":"bot","fmla":"+- 5400000 0 adval"},{"name":"lef","fmla":"+- 10800000 0 adval"},{"name":"top","fmla":"+- 16200000 0 adval"},{"name":"rig","fmla":"+- 21600000 0 adval"},{"name":"c3","fmla":"?: top adval 0"},{"name":"c2","fmla":"?: lef 10800000 c3"},{"name":"c1","fmla":"?: bot rig c2"},{"name":"stAng","fmla":"?: adval c1 0"},{"name":"w1","fmla":"+- 21600000 0 stAng"},{"name":"stAngB","fmla":"?: stAng w1 0"},{"name":"td1","fmla":"*/ bot 2 1"},{"name":"td2","fmla":"*/ top 2 1"},{"name":"ntd2","fmla":"+- 0 0 td2"},{"name":"w2","fmla":"+- 0 0 10800000"},{"name":"c6","fmla":"?: top ntd2 w2"},{"name":"c5","fmla":"?: lef 10800000 c6"},{"name":"c4","fmla":"?: bot td1 c5"},{"name":"v1","fmla":"?: adval c4 10800000"},{"name":"swAngT","fmla":"+- 0 0 v1"},{"name":"stT","fmla":"?: lef stAngB stAng"},{"name":"stB","fmla":"?: lef stAng stAngB"},{"name":"swT","fmla":"?: lef v1 swAngT"},{"name":"swB","fmla":"?: lef swAngT v1"},{"name":"wt1","fmla":"sin wd2 stT"},{"name":"ht1","fmla":"cos hd2 stT"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"wt6","fmla":"sin wd2 stB"},{"name":"ht6","fmla":"cos hd2 stB"},{"name":"dx6","fmla":"cat2 wd2 ht6 wt6"},{"name":"dy6","fmla":"sat2 hd2 ht6 wt6"},{"name":"x6","fmla":"+- hc dx6 0"},{"name":"y6","fmla":"+- vc dy6 0"},{"name":"adval2","fmla":"pin 40000 adj2 99000"},{"name":"ratio","fmla":"*/ adval2 1 100000"},{"name":"iwd2","fmla":"*/ wd2 ratio 1"},{"name":"ihd2","fmla":"*/ hd2 ratio 1"},{"name":"wt2","fmla":"sin iwd2 stT"},{"name":"ht2","fmla":"cos ihd2 stT"},{"name":"dx2","fmla":"cat2 iwd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 ihd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"},{"name":"wt5","fmla":"sin iwd2 stB"},{"name":"ht5","fmla":"cos ihd2 stB"},{"name":"dx5","fmla":"cat2 iwd2 ht5 wt5"},{"name":"dy5","fmla":"sat2 ihd2 ht5 wt5"},{"name":"x5","fmla":"+- hc dx5 0"},{"name":"y5","fmla":"+- vc dy5 0"},{"name":"d1","fmla":"+- hd2 0 ihd2"},{"name":"d12","fmla":"*/ d1 1 2"},{"name":"yu","fmla":"+- vc 0 d12"},{"name":"yd","fmla":"+- vc d12 0"},{"name":"v1","fmla":"*/ d12 d12 1"},{"name":"v2","fmla":"*/ ihd2 ihd2 1"},{"name":"v3","fmla":"*/ v1 1 v2"},{"name":"v4","fmla":"+- 1 0 v3"},{"name":"v5","fmla":"*/ iwd2 iwd2 1"},{"name":"v6","fmla":"*/ v4 v5 1"},{"name":"v7","fmla":"sqrt v6"},{"name":"xl","fmla":"+- hc 0 v7"},{"name":"xr","fmla":"+- hc v7 0"},{"name":"wtadj","fmla":"sin iwd2 adj1"},{"name":"htadj","fmla":"cos ihd2 adj1"},{"name":"dxadj","fmla":"cat2 iwd2 htadj wtadj"},{"name":"dyadj","fmla":"sat2 ihd2 htadj wtadj"},{"name":"xadj","fmla":"+- hc dxadj 0"},{"name":"yadj","fmla":"+- vc dyadj 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stT","swAng":"swT"}]},{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"stT","swAng":"swT"}]},{"cmds":[{"c":"M","pts":[{"x":"xl","y":"yu"}]},{"c":"L","pts":[{"x":"xr","y":"yu"}]}]},{"cmds":[{"c":"M","pts":[{"x":"xl","y":"yd"}]},{"c":"L","pts":[{"x":"xr","y":"yd"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x5","y":"y5"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"stB","swAng":"swB"}]},{"cmds":[{"c":"M","pts":[{"x":"x6","y":"y6"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"stB","swAng":"swB"}]}]},"textCanDown":{"av":[{"name":"adj","fmla":"val 14286"}],"gd":[{"name":"a","fmla":"pin 0 adj 33333"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y0","fmla":"+- t dy 0"},{"name":"y1","fmla":"+- b 0 dy"},{"name":"ncd2","fmla":"*/ cd2 -1 1"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"A","wR":"wd2","hR":"dy","stAng":"cd2","swAng":"ncd2"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"dy","stAng":"cd2","swAng":"ncd2"}]}]},"textCanUp":{"av":[{"name":"adj","fmla":"val 85714"}],"gd":[{"name":"a","fmla":"pin 66667 adj 100000"},{"name":"dy1","fmla":"*/ a h 100000"},{"name":"dy","fmla":"+- h 0 dy1"},{"name":"y0","fmla":"+- t dy1 0"},{"name":"y1","fmla":"+- t dy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"dy","stAng":"cd2","swAng":"cd2"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"A","wR":"wd2","hR":"dy","stAng":"cd2","swAng":"cd2"}]}]},"textCascadeDown":{"av":[{"name":"adj","fmla":"val 44444"}],"gd":[{"name":"a","fmla":"pin 28570 adj 100000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"dy2","fmla":"+- h 0 dy"},{"name":"dy3","fmla":"*/ dy2 1 4"},{"name":"y2","fmla":"+- t dy3 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textCascadeUp":{"av":[{"name":"adj","fmla":"val 44444"}],"gd":[{"name":"a","fmla":"pin 28570 adj 100000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"dy2","fmla":"+- h 0 dy"},{"name":"dy3","fmla":"*/ dy2 1 4"},{"name":"y2","fmla":"+- t dy3 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]}]}]},"textChevron":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"y","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t b y"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"hc","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textChevronInverted":{"av":[{"name":"adj","fmla":"val 75000"}],"gd":[{"name":"a","fmla":"pin 50000 adj 100000"},{"name":"y","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- b 0 y"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"hc","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y"}]}]}]},"textCircle":{"av":[{"name":"adj","fmla":"val 10800000"}],"gd":[{"name":"adval","fmla":"pin 0 adj 21599999"},{"name":"d0","fmla":"+- adval 0 10800000"},{"name":"d1","fmla":"+- 10800000 0 adval"},{"name":"d2","fmla":"+- 21600000 0 adval"},{"name":"d3","fmla":"?: d1 d1 10799999"},{"name":"d4","fmla":"?: d0 d2 d3"},{"name":"swAng","fmla":"*/ d4 2 1"},{"name":"wt1","fmla":"sin wd2 adj"},{"name":"ht1","fmla":"cos hd2 adj"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"adval","swAng":"swAng"}]}]},"textCirclePour":{"av":[{"name":"adj1","fmla":"val cd2"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"adval","fmla":"pin 0 adj1 21599999"},{"name":"d0","fmla":"+- adval 0 10800000"},{"name":"d1","fmla":"+- 10800000 0 adval"},{"name":"d2","fmla":"+- 21600000 0 adval"},{"name":"d3","fmla":"?: d1 d1 10799999"},{"name":"d4","fmla":"?: d0 d2 d3"},{"name":"swAng","fmla":"*/ d4 2 1"},{"name":"wt1","fmla":"sin wd2 adval"},{"name":"ht1","fmla":"cos hd2 adval"},{"name":"dx1","fmla":"cat2 wd2 ht1 wt1"},{"name":"dy1","fmla":"sat2 hd2 ht1 wt1"},{"name":"x1","fmla":"+- hc dx1 0"},{"name":"y1","fmla":"+- vc dy1 0"},{"name":"adval2","fmla":"pin 0 adj2 99000"},{"name":"ratio","fmla":"*/ adval2 1 100000"},{"name":"iwd2","fmla":"*/ wd2 ratio 1"},{"name":"ihd2","fmla":"*/ hd2 ratio 1"},{"name":"wt2","fmla":"sin iwd2 adval"},{"name":"ht2","fmla":"cos ihd2 adval"},{"name":"dx2","fmla":"cat2 iwd2 ht2 wt2"},{"name":"dy2","fmla":"sat2 ihd2 ht2 wt2"},{"name":"x2","fmla":"+- hc dx2 0"},{"name":"y2","fmla":"+- vc dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"y1"}]},{"c":"A","wR":"wd2","hR":"hd2","stAng":"adval","swAng":"swAng"}]},{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y2"}]},{"c":"A","wR":"iwd2","hR":"ihd2","stAng":"adval","swAng":"swAng"}]}]},"textCurveDown":{"av":[{"name":"adj","fmla":"val 45977"}],"gd":[{"name":"a","fmla":"pin 0 adj 56338"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"gd1","fmla":"*/ dy 3 4"},{"name":"gd2","fmla":"*/ dy 5 4"},{"name":"gd3","fmla":"*/ dy 3 8"},{"name":"gd4","fmla":"*/ dy 1 8"},{"name":"gd5","fmla":"+- h 0 gd3"},{"name":"gd6","fmla":"+- gd4 h 0"},{"name":"y0","fmla":"+- t dy 0"},{"name":"y1","fmla":"+- t gd1 0"},{"name":"y2","fmla":"+- t gd2 0"},{"name":"y3","fmla":"+- t gd3 0"},{"name":"y4","fmla":"+- t gd4 0"},{"name":"y5","fmla":"+- t gd5 0"},{"name":"y6","fmla":"+- t gd6 0"},{"name":"x1","fmla":"+- l wd3 0"},{"name":"x2","fmla":"+- r 0 wd3"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"x1","y":"y1"},{"x":"x2","y":"y2"},{"x":"r","y":"y0"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y5"}]},{"c":"C","pts":[{"x":"x1","y":"y6"},{"x":"x2","y":"y6"},{"x":"r","y":"y5"}]}]}]},"textCurveUp":{"av":[{"name":"adj","fmla":"val 45977"}],"gd":[{"name":"a","fmla":"pin 0 adj 56338"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"gd1","fmla":"*/ dy 3 4"},{"name":"gd2","fmla":"*/ dy 5 4"},{"name":"gd3","fmla":"*/ dy 3 8"},{"name":"gd4","fmla":"*/ dy 1 8"},{"name":"gd5","fmla":"+- h 0 gd3"},{"name":"gd6","fmla":"+- gd4 h 0"},{"name":"y0","fmla":"+- t dy 0"},{"name":"y1","fmla":"+- t gd1 0"},{"name":"y2","fmla":"+- t gd2 0"},{"name":"y3","fmla":"+- t gd3 0"},{"name":"y4","fmla":"+- t gd4 0"},{"name":"y5","fmla":"+- t gd5 0"},{"name":"y6","fmla":"+- t gd6 0"},{"name":"x1","fmla":"+- l wd3 0"},{"name":"x2","fmla":"+- r 0 wd3"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y0"}]},{"c":"C","pts":[{"x":"x1","y":"y2"},{"x":"x2","y":"y1"},{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y5"}]},{"c":"C","pts":[{"x":"x1","y":"y6"},{"x":"x2","y":"y6"},{"x":"r","y":"y5"}]}]}]},"textDeflate":{"av":[{"name":"adj","fmla":"val 18750"}],"gd":[{"name":"a","fmla":"pin 0 adj 37500"},{"name":"dy","fmla":"*/ a ss 100000"},{"name":"gd0","fmla":"*/ dy 4 3"},{"name":"gd1","fmla":"+- h 0 gd0"},{"name":"adjY","fmla":"+- t dy 0"},{"name":"y0","fmla":"+- t gd0 0"},{"name":"y1","fmla":"+- t gd1 0"},{"name":"x0","fmla":"+- l wd3 0"},{"name":"x1","fmla":"+- r 0 wd3"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"C","pts":[{"x":"x0","y":"y0"},{"x":"x1","y":"y0"},{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"C","pts":[{"x":"x0","y":"y1"},{"x":"x1","y":"y1"},{"x":"r","y":"b"}]}]}]},"textDeflateBottom":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 6250 adj 100000"},{"name":"dy","fmla":"*/ a ss 100000"},{"name":"dy2","fmla":"+- h 0 dy"},{"name":"y1","fmla":"+- t dy 0"},{"name":"cp","fmla":"+- y1 0 dy2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"Q","pts":[{"x":"hc","y":"cp"},{"x":"r","y":"b"}]}]}]},"textDeflateInflate":{"av":[{"name":"adj","fmla":"val 35000"}],"gd":[{"name":"a","fmla":"pin 5000 adj 95000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"del","fmla":"*/ h 5 100"},{"name":"dh1","fmla":"*/ h 45 100"},{"name":"dh2","fmla":"*/ h 55 100"},{"name":"yh","fmla":"+- dy 0 del"},{"name":"yl","fmla":"+- dy del 0"},{"name":"y3","fmla":"+- yh yh dh1"},{"name":"y4","fmla":"+- yl yl dh2"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"dh1"}]},{"c":"Q","pts":[{"x":"hc","y":"y3"},{"x":"r","y":"dh1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"dh2"}]},{"c":"Q","pts":[{"x":"hc","y":"y4"},{"x":"r","y":"dh2"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textDeflateInflateDeflate":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 3000 adj 47000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"del","fmla":"*/ h 3 100"},{"name":"ey1","fmla":"*/ h 30 100"},{"name":"ey2","fmla":"*/ h 36 100"},{"name":"ey3","fmla":"*/ h 63 100"},{"name":"ey4","fmla":"*/ h 70 100"},{"name":"by","fmla":"+- b 0 dy"},{"name":"yh1","fmla":"+- dy 0 del"},{"name":"yl1","fmla":"+- dy del 0"},{"name":"yh2","fmla":"+- by 0 del"},{"name":"yl2","fmla":"+- by del 0"},{"name":"y1","fmla":"+- yh1 yh1 ey1"},{"name":"y2","fmla":"+- yl1 yl1 ey2"},{"name":"y3","fmla":"+- yh2 yh2 ey3"},{"name":"y4","fmla":"+- yl2 yl2 ey4"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"ey1"}]},{"c":"Q","pts":[{"x":"hc","y":"y1"},{"x":"r","y":"ey1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"ey2"}]},{"c":"Q","pts":[{"x":"hc","y":"y2"},{"x":"r","y":"ey2"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"ey3"}]},{"c":"Q","pts":[{"x":"hc","y":"y3"},{"x":"r","y":"ey3"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"ey4"}]},{"c":"Q","pts":[{"x":"hc","y":"y4"},{"x":"r","y":"ey4"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textDeflateTop":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 93750"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"cp","fmla":"+- y1 dy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"Q","pts":[{"x":"hc","y":"cp"},{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textDoubleWave1":{"av":[{"name":"adj1","fmla":"val 6250"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 12500"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"of","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs of"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx8","fmla":"?: of2 of2 0"},{"name":"x8","fmla":"+- r 0 dx8"},{"name":"dx3","fmla":"+/ dx2 x8 6"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"dx4","fmla":"+/ dx2 x8 3"},{"name":"x4","fmla":"+- x2 dx4 0"},{"name":"x5","fmla":"+/ x2 x8 2"},{"name":"x6","fmla":"+- x5 dx3 0"},{"name":"x7","fmla":"+/ x6 x8 2"},{"name":"x9","fmla":"+- l dx8 0"},{"name":"x15","fmla":"+- r dx2 0"},{"name":"x10","fmla":"+- x9 dx3 0"},{"name":"x11","fmla":"+- x9 dx4 0"},{"name":"x12","fmla":"+/ x9 x15 2"},{"name":"x13","fmla":"+- x12 dx3 0"},{"name":"x14","fmla":"+/ x13 x15 2"},{"name":"x16","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc of 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y2"},{"x":"x4","y":"y3"},{"x":"x5","y":"y1"}]},{"c":"C","pts":[{"x":"x6","y":"y2"},{"x":"x7","y":"y3"},{"x":"x8","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x9","y":"y4"}]},{"c":"C","pts":[{"x":"x10","y":"y5"},{"x":"x11","y":"y6"},{"x":"x12","y":"y4"}]},{"c":"C","pts":[{"x":"x13","y":"y5"},{"x":"x14","y":"y6"},{"x":"x15","y":"y4"}]}]}]},"textFadeDown":{"av":[{"name":"adj","fmla":"val 33333"}],"gd":[{"name":"a","fmla":"pin 0 adj 49999"},{"name":"dx","fmla":"*/ a w 100000"},{"name":"x1","fmla":"+- l dx 0"},{"name":"x2","fmla":"+- r 0 dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]}]}]},"textFadeLeft":{"av":[{"name":"adj","fmla":"val 33333"}],"gd":[{"name":"a","fmla":"pin 0 adj 49999"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"y2","fmla":"+- b 0 dy"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textFadeRight":{"av":[{"name":"adj","fmla":"val 33333"}],"gd":[{"name":"a","fmla":"pin 0 adj 49999"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"y2","fmla":"+- b 0 dy"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]}]},"textFadeUp":{"av":[{"name":"adj","fmla":"val 33333"}],"gd":[{"name":"a","fmla":"pin 0 adj 49999"},{"name":"dx","fmla":"*/ a w 100000"},{"name":"x1","fmla":"+- l dx 0"},{"name":"x2","fmla":"+- r 0 dx"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textInflate":{"av":[{"name":"adj","fmla":"val 18750"}],"gd":[{"name":"a","fmla":"pin 0 adj 20000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"gd","fmla":"*/ dy 1 3"},{"name":"gd0","fmla":"+- 0 0 gd"},{"name":"gd1","fmla":"+- h 0 gd0"},{"name":"ty","fmla":"+- t dy 0"},{"name":"by","fmla":"+- b 0 dy"},{"name":"y0","fmla":"+- t gd0 0"},{"name":"y1","fmla":"+- t gd1 0"},{"name":"x0","fmla":"+- l wd3 0"},{"name":"x1","fmla":"+- r 0 wd3"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"ty"}]},{"c":"C","pts":[{"x":"x0","y":"y0"},{"x":"x1","y":"y0"},{"x":"r","y":"ty"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"by"}]},{"c":"C","pts":[{"x":"x0","y":"y1"},{"x":"x1","y":"y1"},{"x":"r","y":"by"}]}]}]},"textInflateBottom":{"av":[{"name":"adj","fmla":"val 60000"}],"gd":[{"name":"a","fmla":"pin 60000 adj 100000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"ty","fmla":"+- t dy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"ty"}]},{"c":"Q","pts":[{"x":"hc","y":"b"},{"x":"r","y":"ty"}]}]}]},"textInflateTop":{"av":[{"name":"adj","fmla":"val 40000"}],"gd":[{"name":"a","fmla":"pin 0 adj 50000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"ty","fmla":"+- t dy 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"ty"}]},{"c":"Q","pts":[{"x":"hc","y":"t"},{"x":"r","y":"ty"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textPlain":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 30000 adj 70000"},{"name":"mid","fmla":"*/ a w 100000"},{"name":"midDir","fmla":"+- mid 0 hc"},{"name":"dl","fmla":"+- mid 0 l"},{"name":"dr","fmla":"+- r 0 mid"},{"name":"dl2","fmla":"*/ dl 2 1"},{"name":"dr2","fmla":"*/ dr 2 1"},{"name":"dx","fmla":"?: midDir dr2 dl2"},{"name":"xr","fmla":"+- l dx 0"},{"name":"xl","fmla":"+- r 0 dx"},{"name":"tlx","fmla":"?: midDir l xl"},{"name":"trx","fmla":"?: midDir xr r"},{"name":"blx","fmla":"?: midDir xl l"},{"name":"brx","fmla":"?: midDir r xr"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"tlx","y":"t"}]},{"c":"L","pts":[{"x":"trx","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"blx","y":"b"}]},{"c":"L","pts":[{"x":"brx","y":"b"}]}]}]},"textRingInside":{"av":[{"name":"adj","fmla":"val 60000"}],"gd":[{"name":"a","fmla":"pin 50000 adj 99000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y","fmla":"+- t dy 0"},{"name":"r","fmla":"*/ dy 1 2"},{"name":"y1","fmla":"+- t r 0"},{"name":"y2","fmla":"+- b 0 r"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"r","stAng":"10800000","swAng":"21599999"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"A","wR":"wd2","hR":"r","stAng":"10800000","swAng":"21599999"}]}]},"textRingOutside":{"av":[{"name":"adj","fmla":"val 60000"}],"gd":[{"name":"a","fmla":"pin 50000 adj 99000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y","fmla":"+- t dy 0"},{"name":"r","fmla":"*/ dy 1 2"},{"name":"y1","fmla":"+- t r 0"},{"name":"y2","fmla":"+- b 0 r"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"A","wR":"wd2","hR":"r","stAng":"10800000","swAng":"-21599999"}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"A","wR":"wd2","hR":"r","stAng":"10800000","swAng":"-21599999"}]}]},"textSlantDown":{"av":[{"name":"adj","fmla":"val 44445"}],"gd":[{"name":"a","fmla":"pin 28569 adj 100000"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"y2","fmla":"+- b 0 dy"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textSlantUp":{"av":[{"name":"adj","fmla":"val 55555"}],"gd":[{"name":"a","fmla":"pin 0 adj 71431"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"y1","fmla":"+- t dy 0"},{"name":"y2","fmla":"+- b 0 dy"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]}]},"textStop":{"av":[{"name":"adj","fmla":"val 25000"}],"gd":[{"name":"a","fmla":"pin 14286 adj 50000"},{"name":"dx","fmla":"*/ w 1 3"},{"name":"dy","fmla":"*/ a h 100000"},{"name":"x1","fmla":"+- l dx 0"},{"name":"x2","fmla":"+- r 0 dx"},{"name":"y1","fmla":"+- t dy 0"},{"name":"y2","fmla":"+- b 0 dy"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"t"}]},{"c":"L","pts":[{"x":"x2","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y2"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y2"}]}]}]},"textTriangle":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 100000"},{"name":"y","fmla":"*/ a h 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"y"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"b"}]}]}]},"textTriangleInverted":{"av":[{"name":"adj","fmla":"val 50000"}],"gd":[{"name":"a","fmla":"pin 0 adj 100000"},{"name":"y","fmla":"*/ a h 100000"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"t"}]},{"c":"L","pts":[{"x":"r","y":"t"}]}]},{"cmds":[{"c":"M","pts":[{"x":"l","y":"y"}]},{"c":"L","pts":[{"x":"hc","y":"b"}]},{"c":"L","pts":[{"x":"r","y":"y"}]}]}]},"textWave1":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 20000"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"of","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs of"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx5","fmla":"?: of2 of2 0"},{"name":"x5","fmla":"+- r 0 dx5"},{"name":"dx3","fmla":"+/ dx2 x5 3"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"x4","fmla":"+/ x3 x5 2"},{"name":"x6","fmla":"+- l dx5 0"},{"name":"x10","fmla":"+- r dx2 0"},{"name":"x7","fmla":"+- x6 dx3 0"},{"name":"x8","fmla":"+/ x7 x10 2"},{"name":"x9","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc of 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y2"},{"x":"x4","y":"y3"},{"x":"x5","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x6","y":"y4"}]},{"c":"C","pts":[{"x":"x7","y":"y5"},{"x":"x8","y":"y6"},{"x":"x10","y":"y4"}]}]}]},"textWave2":{"av":[{"name":"adj1","fmla":"val 12500"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 20000"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"of","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs of"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx5","fmla":"?: of2 of2 0"},{"name":"x5","fmla":"+- r 0 dx5"},{"name":"dx3","fmla":"+/ dx2 x5 3"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"x4","fmla":"+/ x3 x5 2"},{"name":"x6","fmla":"+- l dx5 0"},{"name":"x10","fmla":"+- r dx2 0"},{"name":"x7","fmla":"+- x6 dx3 0"},{"name":"x8","fmla":"+/ x7 x10 2"},{"name":"x9","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc of 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y3"},{"x":"x4","y":"y2"},{"x":"x5","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x6","y":"y4"}]},{"c":"C","pts":[{"x":"x7","y":"y6"},{"x":"x8","y":"y5"},{"x":"x10","y":"y4"}]}]}]},"textWave4":{"av":[{"name":"adj1","fmla":"val 6250"},{"name":"adj2","fmla":"val 0"}],"gd":[{"name":"a1","fmla":"pin 0 adj1 12500"},{"name":"a2","fmla":"pin -10000 adj2 10000"},{"name":"y1","fmla":"*/ h a1 100000"},{"name":"dy2","fmla":"*/ y1 10 3"},{"name":"y2","fmla":"+- y1 0 dy2"},{"name":"y3","fmla":"+- y1 dy2 0"},{"name":"y4","fmla":"+- b 0 y1"},{"name":"y5","fmla":"+- y4 0 dy2"},{"name":"y6","fmla":"+- y4 dy2 0"},{"name":"of","fmla":"*/ w a2 100000"},{"name":"of2","fmla":"*/ w a2 50000"},{"name":"x1","fmla":"abs of"},{"name":"dx2","fmla":"?: of2 0 of2"},{"name":"x2","fmla":"+- l 0 dx2"},{"name":"dx8","fmla":"?: of2 of2 0"},{"name":"x8","fmla":"+- r 0 dx8"},{"name":"dx3","fmla":"+/ dx2 x8 6"},{"name":"x3","fmla":"+- x2 dx3 0"},{"name":"dx4","fmla":"+/ dx2 x8 3"},{"name":"x4","fmla":"+- x2 dx4 0"},{"name":"x5","fmla":"+/ x2 x8 2"},{"name":"x6","fmla":"+- x5 dx3 0"},{"name":"x7","fmla":"+/ x6 x8 2"},{"name":"x9","fmla":"+- l dx8 0"},{"name":"x15","fmla":"+- r dx2 0"},{"name":"x10","fmla":"+- x9 dx3 0"},{"name":"x11","fmla":"+- x9 dx4 0"},{"name":"x12","fmla":"+/ x9 x15 2"},{"name":"x13","fmla":"+- x12 dx3 0"},{"name":"x14","fmla":"+/ x13 x15 2"},{"name":"x16","fmla":"+- r 0 x1"},{"name":"xAdj","fmla":"+- hc of 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"x2","y":"y1"}]},{"c":"C","pts":[{"x":"x3","y":"y3"},{"x":"x4","y":"y2"},{"x":"x5","y":"y1"}]},{"c":"C","pts":[{"x":"x6","y":"y3"},{"x":"x7","y":"y2"},{"x":"x8","y":"y1"}]}]},{"cmds":[{"c":"M","pts":[{"x":"x9","y":"y4"}]},{"c":"C","pts":[{"x":"x10","y":"y6"},{"x":"x11","y":"y5"},{"x":"x12","y":"y4"}]},{"c":"C","pts":[{"x":"x13","y":"y6"},{"x":"x14","y":"y5"},{"x":"x15","y":"y4"}]}]}]},"upArrow":{"av":[{"name":"adj1","fmla":"val 50000"},{"name":"adj2","fmla":"val 50000"}],"gd":[{"name":"maxAdj2","fmla":"*/ 100000 h ss"},{"name":"a1","fmla":"pin 0 adj1 100000"},{"name":"a2","fmla":"pin 0 adj2 maxAdj2"},{"name":"dy1","fmla":"*/ ss a2 100000"},{"name":"y1","fmla":"+- t dy1 0"},{"name":"dx1","fmla":"*/ w a1 200000"},{"name":"x1","fmla":"+- hc 0 dx1"},{"name":"x2","fmla":"+- hc dx1 0"},{"name":"dy2","fmla":"*/ x1 dy1 wd2"},{"name":"y2","fmla":"+- y1 dy2 0"}],"paths":[{"cmds":[{"c":"M","pts":[{"x":"l","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"y1"}]},{"c":"L","pts":[{"x":"x1","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"b"}]},{"c":"L","pts":[{"x":"x2","y":"y1"}]},{"c":"L","pts":[{"x":"r","y":"y1"}]},{"c":"L","pts":[{"x":"hc","y":"t"}]},{"c":"Z"}]}]}}'), Js = {
  shapes: Qs
}, qt = 6e4, Ra = Math.PI / 180, t0 = {
  cd2: 180 * qt,
  cd4: 90 * qt,
  cd8: 45 * qt,
  "3cd4": 270 * qt,
  "3cd8": 135 * qt,
  "5cd8": 225 * qt,
  "7cd8": 315 * qt
}, a0 = { dy: "dy1" }, n0 = Js.shapes;
function e0(t, a, n) {
  return t < a ? a : t > n ? n : t;
}
function s0(t, a) {
  const n = Math.min(t, a);
  return {
    w: t,
    h: a,
    l: 0,
    t: 0,
    r: t,
    b: a,
    hc: t / 2,
    vc: a / 2,
    ls: Math.max(t, a),
    ss: n,
    ...t0
  };
}
function r0(t, a) {
  const n = /^(wd|hd|ssd)(\d+)$/.exec(t);
  if (!n) return;
  const e = Number(n[2]);
  return !Number.isFinite(e) || e === 0 ? void 0 : (n[1] === "wd" ? a.w : n[1] === "hd" ? a.h : a.ss) / e;
}
function sa(t, a) {
  if (t == null) return 0;
  const n = String(t).trim();
  if (n === "") return 0;
  const e = Number(n);
  if (Number.isFinite(e)) return e;
  let s = n;
  if (!Object.prototype.hasOwnProperty.call(a, s)) {
    const l = a0[s];
    l && Object.prototype.hasOwnProperty.call(a, l) && (s = l);
  }
  if (Object.prototype.hasOwnProperty.call(a, s)) return a[s];
  const r = r0(s, a);
  return r === void 0 ? 0 : r;
}
function Vn(t, a) {
  const n = String(t || "").trim().split(/\s+/), e = n[0], s = (l) => sa(n[l], a), r = (l) => l / qt * Ra;
  switch (e) {
    case "val":
      return s(1);
    case "*/":
      return s(1) * s(2) / (s(3) || 1);
    case "+-":
      return s(1) + s(2) - s(3);
    case "+/":
      return (s(1) + s(2)) / (s(3) || 1);
    case "?:":
      return s(1) > 0 ? s(2) : s(3);
    case "abs":
      return Math.abs(s(1));
    case "at2":
      return Math.atan2(s(2), s(1)) / Ra * qt;
    case "cos":
      return s(1) * Math.cos(r(s(2)));
    case "sin":
      return s(1) * Math.sin(r(s(2)));
    case "tan":
      return s(1) * Math.tan(r(s(2)));
    case "cat2":
      return s(1) * Math.cos(Math.atan2(s(3), s(2)));
    case "sat2":
      return s(1) * Math.sin(Math.atan2(s(3), s(2)));
    case "max":
      return Math.max(s(1), s(2));
    case "min":
      return Math.min(s(1), s(2));
    case "mod":
      return Math.sqrt(s(1) ** 2 + s(2) ** 2 + s(3) ** 2);
    case "pin":
      return e0(s(2), s(1), s(3));
    case "sqrt":
      return Math.sqrt(Math.max(0, s(1)));
    default:
      return 0;
  }
}
function ze(t, a, n, e) {
  const s = s0(a, n);
  for (const r of t.av || []) {
    const l = e ? e[r.name] : void 0;
    s[r.name] = typeof l == "number" && Number.isFinite(l) ? l : Vn(r.fmla, s);
  }
  for (const r of t.gd || [])
    s[r.name] = Vn(r.fmla, s);
  return s;
}
function St(t) {
  return Number.isFinite(t) ? String(Math.round(t * 1e3) / 1e3) : "0";
}
function l0(t, a, n, e, s) {
  const r = sa(a.wR, n), l = sa(a.hR, n), m = r * e, c = l * s, i = sa(a.stAng, n) / qt * Ra, f = sa(a.swAng, n) / qt * Ra, o = (F) => Math.atan2(r * Math.sin(F), l * Math.cos(F)), x = r === 0 || l === 0, d = x ? i : o(i), y = x ? f : o(i + f) - d, u = x ? 0 : Math.round((f - y) / (2 * Math.PI)), p = y + u * 2 * Math.PI, w = t.x - m * Math.cos(d), A = t.y - c * Math.sin(d), b = Math.abs(m), M = Math.abs(c), v = Math.max(1, Math.ceil(Math.abs(p) / Math.PI - 1e-9)), N = p / v;
  let S = "", B = d;
  for (let F = 0; F < v; F += 1) {
    B += N;
    const L = w + m * Math.cos(B), j = A + c * Math.sin(B), g = Math.abs(N / Ra) > 180 ? 1 : 0, P = N > 0 ? 1 : 0;
    S += ` A ${St(b)} ${St(M)} 0 ${g} ${P} ${St(L)} ${St(j)}`;
  }
  return {
    data: S,
    end: { x: w + m * Math.cos(B), y: A + c * Math.sin(B) }
  };
}
function He(t, a, n, e) {
  const s = t.w ? n / t.w : 1, r = t.h ? e / t.h : 1, l = (f) => ({
    x: sa(f.x, a) * s,
    y: sa(f.y, a) * r
  });
  let m = "", c = { x: 0, y: 0 }, i = !1;
  for (const f of t.cmds || [])
    switch (f.c) {
      case "M": {
        const o = l(f.pts[0]);
        c = o, i = !0, m += `${m ? " " : ""}M ${St(o.x)} ${St(o.y)}`;
        break;
      }
      case "L": {
        for (const o of f.pts) {
          const x = l(o);
          c = x, m += ` L ${St(x.x)} ${St(x.y)}`;
        }
        break;
      }
      case "C": {
        for (let o = 0; o + 2 < f.pts.length; o += 3) {
          const x = l(f.pts[o]), d = l(f.pts[o + 1]), y = l(f.pts[o + 2]);
          c = y, m += ` C ${St(x.x)} ${St(x.y)} ${St(d.x)} ${St(d.y)} ${St(y.x)} ${St(y.y)}`;
        }
        break;
      }
      case "Q": {
        for (let o = 0; o + 1 < f.pts.length; o += 2) {
          const x = l(f.pts[o]), d = l(f.pts[o + 1]);
          c = d, m += ` Q ${St(x.x)} ${St(x.y)} ${St(d.x)} ${St(d.y)}`;
        }
        break;
      }
      case "A": {
        if (!i) break;
        const o = l0(c, f, a, s, r);
        c = o.end, m += o.data;
        break;
      }
      case "Z":
        m += " Z";
        break;
    }
  return m.trim();
}
function m0(t, a, n, e) {
  const s = n0[t];
  if (!s || !s.paths || s.paths.length === 0) return null;
  const r = ze(s, a, n, e);
  let l = "", m = "";
  for (const c of s.paths) {
    const i = He(c, r, a, n);
    if (!i) continue;
    const f = c.stroke !== "false" && c.stroke !== "none", o = c.fill !== "none";
    f && (m += `${m ? " " : ""}${i}`), o && (l += `${l ? " " : ""}${i}`);
  }
  return { fill: l, stroke: m };
}
function Ue(t, a, n, e) {
  if (!t || !t.paths || t.paths.length === 0) return null;
  const s = ze(t, a, n, e);
  let r = "";
  for (const l of t.paths) {
    const m = He(l, s, a, n);
    m && (r += `${r ? " " : ""}${m}`);
  }
  return r || null;
}
function Ia(t) {
  const a = t.split(".").pop().toLowerCase();
  return {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    svg: "image/svg+xml",
    webp: "image/webp",
    bmp: "image/bmp",
    tif: "image/tiff",
    tiff: "image/tiff",
    emf: "image/x-emf",
    wmf: "image/x-wmf",
    // R122：动画音效 `<p:audio><p:sndTgt r:embed>` 指向的 part 也走这里。
    // 之前只有图片扩展名 ⇒ `audio1.wav` 被登记成 `application/octet-stream`，
    // 交给 Blob/<audio> 时 MIME 不对。与 media-runtime.js 的 EXTRA_MIME 保持同口径。
    wav: "audio/wav",
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    ogg: "audio/ogg"
  }[a] || "application/octet-stream";
}
let ua = null;
function c0(t) {
  if (!t || typeof t != "object")
    throw new Error("configureMedia(next): next 必须是对象");
  ua = t;
}
function fn(t) {
  if (!ua || ua[t] === void 0 || ua[t] === null)
    throw new Error(
      `media 模块未注入依赖 ${t} —— 调用方必须先 configureMedia({ ${t}, ... })`
    );
  return ua[t];
}
const ka = {
  get normalizeFontFamily() {
    return fn("normalizeFontFamily");
  },
  get measureOfficeGlyph() {
    return fn("measureOfficeGlyph");
  },
  // ⚠️ vendorBase 允许是 **thunk**（R9.1）：引擎顶层不再建 AssetResolver，
  // 注入方给的是 `() => ensureAssets().vendorBase`，取值时才决定 URL。
  // 另两项（normalizeFontFamily / measureOfficeGlyph）本身就是函数，走原样返回。
  get vendorBase() {
    const t = fn("vendorBase");
    return typeof t == "function" ? t() : t;
  }
};
async function i0(t, a) {
  return new Promise((n, e) => {
    const s = new FileReader();
    s.onload = () => n(s.result), s.onerror = () => e(s.error), s.readAsDataURL(new Blob([t], { type: a }));
  });
}
let We = 0, Ge = 0;
function o0() {
  return {
    name: "utif",
    requests: We,
    unavailable: Ge,
    available: typeof globalThis.UTIF < "u"
  };
}
function f0(t, a, n) {
  if (We += 1, typeof UTIF > "u")
    return Ge += 1, null;
  try {
    const e = t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength), s = UTIF.decode(e), r = s == null ? void 0 : s[0];
    if (!r || (UTIF.decodeImage(e, r, s), !r.width || !r.height)) return null;
    const l = UTIF.toRGBA8(r), m = Math.min(1, a / r.width, n / r.height), c = Math.max(1, Math.round(r.width * m)), i = Math.max(1, Math.round(r.height * m)), f = document.createElement("canvas");
    f.width = c, f.height = i;
    const o = f.getContext("2d", { alpha: !0 });
    if (c === r.width && i === r.height) {
      const x = o.createImageData(c, i);
      x.data.set(l), o.putImageData(x, 0, 0);
    } else {
      const x = document.createElement("canvas");
      x.width = r.width, x.height = r.height;
      const d = x.getContext("2d", { alpha: !0 }), y = d.createImageData(r.width, r.height);
      y.data.set(l), d.putImageData(y, 0, 0), o.drawImage(x, 0, 0, c, i);
    }
    return f.toDataURL("image/png");
  } catch (e) {
    return console.warn("TIFF 转换失败", e), null;
  }
}
const d0 = [215, 205, 198, 154];
function Yn(t) {
  return t === 134 || t === 128 ? new TextDecoder("gb18030") : t === 136 ? new TextDecoder("big5") : t === 129 ? new TextDecoder("shift_jis") : new TextDecoder("windows-1252");
}
function x0(t) {
  const a = new DataView(t.buffer, t.byteOffset, t.byteLength);
  let n = 0, e = null;
  if (t.length > 22 && d0.every((m, c) => t[c] === m) && (e = {
    left: a.getInt16(6, !0),
    top: a.getInt16(8, !0),
    right: a.getInt16(10, !0),
    bottom: a.getInt16(12, !0)
  }, n = 22), t.length < n + 18) return null;
  const s = a.getUint16(n + 2, !0), r = [];
  let l = n + s * 2;
  for (; l + 6 <= t.length; ) {
    const m = a.getUint32(l, !0), c = a.getUint16(l + 4, !0);
    if (m < 3 || (r.push({
      func: c,
      data: t.subarray(l + 6, l + m * 2)
    }), c === 0)) break;
    l += m * 2;
  }
  return { records: r, placeable: e };
}
function Kn(t, a) {
  const n = t[a], e = t[a + 1];
  return `#${[t[a + 2], e, n].map((r) => r.toString(16).padStart(2, "0")).join("")}`;
}
function y0(t, a) {
  const n = /[A-Za-z0-9]/;
  let e = 0;
  for (const s of t) e += (n.test(s) ? 0.5 : 1) * a;
  return { width: e, ascent: a, descent: a * 0.25 };
}
function h0(t) {
  var x, d, y, u;
  const a = x0(t);
  if (!a) return null;
  const n = (p, w) => p.getInt16(w, !0), e = {
    windowOrg: [0, 0],
    windowExt: null,
    textAlign: 0,
    textColor: "#000000",
    position: [0, 0],
    objects: [],
    lines: [],
    texts: []
  }, s = (p) => String(p).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  for (const { func: p, data: w } of a.records) {
    const A = new DataView(w.buffer, w.byteOffset, w.byteLength);
    switch (p) {
      case 523:
        e.windowOrg = [n(A, 0), n(A, 2)];
        break;
      case 524:
        e.windowExt = [A.getUint16(0, !0), A.getUint16(2, !0)];
        break;
      case 521:
        e.textColor = Kn(w, 0);
        break;
      case 302:
        e.textAlign = A.getUint16(0, !0);
        break;
      case 762: {
        e.objects.push({
          kind: "pen",
          width: Math.abs(A.getInt16(2, !0)) || 1,
          color: Kn(w, 6)
        });
        break;
      }
      case 763: {
        const b = A.getInt16(0, !0), M = w.subarray(18, 50), v = M.indexOf(0), N = Yn(w[13]);
        e.objects.push({
          kind: "font",
          height: Math.abs(b),
          weight: A.getUint16(8, !0),
          italic: w[10],
          underline: w[11],
          strikeout: w[12],
          charset: w[13],
          face: N.decode(M.subarray(0, v < 0 ? M.length : v)).trim()
        });
        break;
      }
      case 301:
        e.currentObject = e.objects[A.getUint16(0, !0)] || null;
        break;
      case 296:
        break;
      case 532:
        e.position = [n(A, 2), n(A, 0)];
        break;
      case 531: {
        const [b, M] = e.position, v = n(A, 2), N = n(A, 0), S = ((x = e.currentObject) == null ? void 0 : x.kind) === "pen" ? e.currentObject : { width: 1, color: "#000000" };
        e.lines.push({ x1: b, y1: M, x2: v, y2: N, width: S.width, color: S.color }), e.position = [v, N];
        break;
      }
      case 1313: {
        const b = A.getUint16(0, !0), M = w.subarray(2, 2 + b), v = n(A, 2 + b + b % 2), N = n(A, 4 + b + b % 2);
        e.texts.push({
          x: N,
          y: v,
          text: new TextDecoder("windows-1252").decode(M),
          font: ((d = e.currentObject) == null ? void 0 : d.kind) === "font" ? e.currentObject : { height: 100, weight: 400, face: "Times New Roman" },
          color: e.textColor
        });
        break;
      }
      case 2610: {
        const b = n(A, 0), M = n(A, 2), v = A.getUint16(4, !0), N = A.getUint16(6, !0);
        let S = 8;
        N & 6 && (S += 8);
        const B = Yn(
          ((y = e.currentObject) == null ? void 0 : y.kind) === "font" ? e.currentObject.charset ?? 1 : 1
        ).decode(w.subarray(S, S + v));
        e.texts.push({
          x: M,
          y: b,
          text: B,
          font: ((u = e.currentObject) == null ? void 0 : u.kind) === "font" ? e.currentObject : { height: 100, weight: 400, face: "Times New Roman" },
          color: e.textColor
        });
        break;
      }
    }
  }
  if (!e.lines.length && !e.texts.length) return null;
  let r = 1 / 0, l = 1 / 0, m = -1 / 0, c = -1 / 0;
  for (const p of e.lines)
    r = Math.min(r, p.x1, p.x2), m = Math.max(m, p.x1, p.x2), l = Math.min(l, p.y1, p.y2), c = Math.max(c, p.y1, p.y2);
  for (const p of e.texts) {
    const w = p.font.height || 100, A = y0(p.text, w), b = p.x - A.width * 0.1;
    r = Math.min(r, b), m = Math.max(m, b + A.width * 1.2), l = Math.min(l, p.y - A.ascent), c = Math.max(c, p.y + A.descent);
  }
  if (!Number.isFinite(r)) return null;
  const i = (m - r) * 0.04 + 1, f = (c - l) * 0.04 + 1;
  r -= i, l -= f, m += i, c += f;
  const o = [
    ...e.lines.map((p) => `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" stroke="${p.color}" stroke-width="${p.width}"/>`),
    ...e.texts.map((p) => {
      const w = p.font, A = w.weight >= 700 ? "700" : "400", b = ka.normalizeFontFamily(w.face || "Times New Roman", w.weight >= 700);
      return `<text x="${p.x}" y="${p.y}" font-family="${s(b)}" font-size="${w.height}" font-weight="${A}" font-style="${w.italic ? "italic" : "normal"}"${w.underline || w.strikeout ? ` text-decoration="${[w.underline ? "underline" : "", w.strikeout ? "line-through" : ""].filter(Boolean).join(" ")}"` : ""} fill="${p.color}">${s(p.text)}</text>`;
    })
  ].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${r} ${l} ${m - r} ${c - l}" preserveAspectRatio="none">${o}</svg>`;
}
function p0(t) {
  try {
    const a = h0(t);
    if (!a) return null;
    const n = new TextEncoder().encode(a);
    let e = "";
    for (const s of n) e += String.fromCharCode(s);
    return `data:image/svg+xml;base64,${btoa(e)}`;
  } catch (a) {
    return console.warn("WMF 解析失败", a), null;
  }
}
function u0(t) {
  if (t.length < 88 || t[0] !== 1 || t[40] !== 32 || t[41] !== 69 || t[42] !== 77 || t[43] !== 70) return null;
  const a = new DataView(t.buffer, t.byteOffset, t.byteLength), n = a.getUint32(4, !0), e = [
    a.getInt32(8, !0),
    a.getInt32(12, !0),
    a.getInt32(16, !0),
    a.getInt32(20, !0)
  ], s = [
    a.getInt32(24, !0),
    a.getInt32(28, !0),
    a.getInt32(32, !0),
    a.getInt32(36, !0)
  ], r = [a.getInt32(72, !0), a.getInt32(76, !0)], l = [a.getInt32(80, !0), a.getInt32(84, !0)];
  let m = null;
  if (l[0] > 0 && l[1] > 0 && s[2] > s[0] && s[3] > s[1]) {
    const f = r[0] / l[0], o = r[1] / l[1];
    m = [
      s[0] / 100 * f,
      s[1] / 100 * o,
      s[2] / 100 * f,
      s[3] / 100 * o
    ];
  }
  const c = [];
  let i = n;
  for (; i + 8 <= t.length; ) {
    const f = a.getUint32(i, !0), o = a.getUint32(i + 4, !0);
    if (o < 8 || i + o > t.length || (c.push({ type: f, data: t.subarray(i, i + o) }), f === 14)) break;
    i += o;
  }
  return { records: c, bounds: e, frame: m };
}
function dn(t, a) {
  const n = t[a], e = t[a + 1], s = t[a + 2];
  return `#${[n, e, s].map((r) => r.toString(16).padStart(2, "0")).join("")}`;
}
function g0(t, a) {
  let n = "";
  for (let s = 0; s < t.length; s += 32768)
    n += String.fromCharCode.apply(null, t.subarray(s, s + 32768));
  return `data:${a};base64,${btoa(n)}`;
}
function w0(t, a) {
  const n = new DataView(t.buffer, t.byteOffset, t.byteLength), e = n.getInt16(a + 4, !0), s = n.getInt16(a + 6, !0), r = n.getUint16(a + 10, !0), l = 1 << r, m = new Uint8Array(40 + l * 4), c = new DataView(m.buffer);
  c.setUint32(0, 40, !0), c.setInt32(4, e, !0), c.setInt32(8, s, !0), c.setUint16(12, 1, !0), c.setUint16(14, r, !0), c.setUint32(32, l, !0);
  for (let i = 0; i < l; i += 1) {
    const f = a + 12 + i * 3;
    if (f + 3 > t.length) break;
    m[40 + i * 4] = t[f], m[40 + i * 4 + 1] = t[f + 1], m[40 + i * 4 + 2] = t[f + 2];
  }
  return m;
}
const A0 = { 4: "image/jpeg", 5: "image/png" };
function b0(t, a, n, e, s) {
  if (a + n > t.length || e + s > t.length) return null;
  const r = new DataView(t.buffer, t.byteOffset, t.byteLength), l = r.getUint32(a, !0), m = r.getUint32(a + 16, !0), c = A0[m];
  let i, f;
  if (c)
    i = null, f = t.subarray(e, e + s);
  else if (l === 12)
    i = w0(t, a), f = t.subarray(e, e + s);
  else if (l >= 40)
    i = t.subarray(a, a + n), f = t.subarray(e, e + s);
  else
    return null;
  const o = new Uint8Array((i ? 14 + i.length : 0) + f.length);
  if (i) {
    o[0] = 66, o[1] = 77;
    const x = new DataView(o.buffer);
    x.setUint32(2, o.length, !0), x.setUint32(10, 14 + i.length, !0), o.set(i, 14), o.set(f, 14 + i.length);
  } else
    o.set(f, 0);
  return { url: g0(o, c || "image/bmp") };
}
const v0 = 136, L0 = 238;
function R0(t, a = 0) {
  var g, P;
  const n = u0(t);
  if (!n) return null;
  const e = n.frame ? n.frame[2] - n.frame[0] : 0, s = e > 1 && a > 0 ? a / e : 0, r = {
    position: [0, 0],
    textAlign: 0,
    // TA_TOP|TA_LEFT
    textColor: "#000000",
    bkMode: 2,
    // OPAQUE
    pen: { width: 1, color: "#000000", style: 0 },
    brush: { color: "#ffffff", style: 0 },
    font: null,
    objects: /* @__PURE__ */ new Map(),
    lines: [],
    texts: [],
    fills: [],
    bitmaps: []
  }, l = [], m = () => ({
    position: [...r.position],
    textAlign: r.textAlign,
    textColor: r.textColor,
    pen: { ...r.pen },
    brush: { ...r.brush },
    font: r.font
  }), c = (I) => {
    I && (r.position = [...I.position], r.textAlign = I.textAlign, r.textColor = I.textColor, r.pen = { ...I.pen }, r.brush = { ...I.brush }, r.font = I.font);
  }, i = (I) => {
    I === 5 && (r.brush = { color: "#000000", style: 1 }), I === 8 && (r.pen = { width: 1, color: "#000000", style: 5 });
  };
  for (const { type: I, data: E } of n.records) {
    const Z = new DataView(E.buffer, E.byteOffset, E.byteLength), T = (q) => Z.getInt32(q, !0);
    switch (I) {
      case 9:
      // EMR_SETWINDOWEXTEX — MM_TEXT 下忽略
      case 10:
      // EMR_SETWINDOWORGEX
      case 13:
      // EMR_SETBRUSHORGEX
      case 30:
      // EMR_INTERSECTCLIPRECT
      case 18:
        I === 18 && (r.bkMode = Z.getUint32(8, !0));
        break;
      case 14:
        break;
      case 22:
        r.textAlign = Z.getUint32(8, !0);
        break;
      case 24:
        r.textColor = dn(E, 8);
        break;
      case 25:
        break;
      case 33:
        l.push(m());
        break;
      case 34: {
        const q = T(8);
        if (q < 0) {
          const D = l.length + q;
          D >= 0 && (c(l[D]), l.length = D);
        }
        break;
      }
      case 37: {
        const q = Z.getUint32(8, !0);
        if (r.objects.has(q)) {
          const D = r.objects.get(q);
          D.kind === "pen" ? r.pen = D : D.kind === "brush" ? r.brush = D : D.kind === "font" && (r.font = D);
        } else
          i(q);
        break;
      }
      case 38: {
        const q = Z.getUint32(12, !0);
        r.objects.set(Z.getUint32(8, !0), {
          kind: "pen",
          style: q,
          width: Math.abs(T(16)) || 1,
          color: dn(E, 24)
        });
        break;
      }
      case 39: {
        const q = Z.getUint32(12, !0);
        r.objects.set(Z.getUint32(8, !0), {
          kind: "brush",
          style: q,
          color: dn(E, 16)
        });
        break;
      }
      case 40:
        r.objects.delete(Z.getUint32(8, !0));
        break;
      case 27:
        r.position = [T(8), T(12)];
        break;
      case 54: {
        const [q, D] = r.position, C = T(8), tt = T(12);
        r.pen.style !== 5 && r.lines.push({ x1: q, y1: D, x2: C, y2: tt, width: r.pen.width, color: r.pen.color }), r.position = [C, tt];
        break;
      }
      case 82: {
        const q = T(12), D = T(28), C = ((P = (g = E.subarray(40, 104)).decode) == null ? void 0 : P.call(g)) ?? new TextDecoder("utf-16le").decode(E.subarray(40, 104));
        r.objects.set(Z.getUint32(8, !0), {
          kind: "font",
          height: q < 0 ? -q : Math.round(q * 0.86),
          weight: D,
          italic: E[32],
          underline: E[33],
          strikeout: E[34],
          face: C.split("\0")[0].trim()
        });
        break;
      }
      case 84: {
        const q = Z.getUint32(44, !0), D = Z.getUint32(48, !0), C = Z.getUint32(52, !0), tt = Z.getUint32(72, !0), Q = T(36), J = T(40);
        if (q === 0 || D + q * 2 > E.length) break;
        const dt = new TextDecoder("utf-16le").decode(
          E.subarray(D, D + q * 2)
        );
        let wt = 0, mt = null;
        if (tt && tt + q * 4 <= E.length) {
          mt = [];
          for (let ot = 0; ot < q; ot += 1) {
            const h = T(tt + ot * 4);
            mt.push(h), wt += Math.abs(h);
          }
        }
        C & 2 && r.fills.push({
          x: T(56),
          y: T(60),
          w: T(64) - T(56),
          h: T(68) - T(60),
          color: "#ffffff"
        });
        const pt = r.font || { height: 12, weight: 400, face: "Times New Roman" }, V = (r.textAlign & 1) === 1, K = V ? r.position[0] : Q, ht = V ? r.position[1] : J;
        r.texts.push({
          x: K,
          y: ht,
          text: dt,
          font: pt,
          color: r.textColor,
          dxs: mt || [],
          align: r.textAlign
        }), V && (r.position = [K + (wt || 0), ht]);
        break;
      }
      case 81: {
        const q = T(24), D = T(28), C = T(72), tt = T(76), Q = Z.getUint32(48, !0);
        if (C <= 0 || tt <= 0) break;
        r.bitmaps.push({
          x: q,
          y: D,
          w: C,
          h: tt,
          data: E,
          offBmi: Q,
          cbBmi: Z.getUint32(52, !0),
          offBits: Z.getUint32(56, !0),
          cbBits: Z.getUint32(60, !0),
          rop3: Z.getUint32(68, !0) >>> 16
        });
        break;
      }
      case 76: {
        const q = Z.getUint32(40, !0), D = T(24), C = T(28), tt = T(32), Q = T(36);
        if (tt > 0 && Q > 0) {
          let J = null;
          q === 66 ? J = "#000000" : q === 16711778 ? J = "#ffffff" : q === 15728673 && (J = r.brush && r.brush.style !== 1 ? r.brush.color || "#ffffff" : null), J && r.fills.push({ x: D, y: C, w: tt, h: Q, color: J });
        }
        break;
      }
    }
  }
  if (!r.lines.length && !r.texts.length && !r.fills.length && !r.bitmaps.length) return null;
  const f = r.bitmaps.map((I) => {
    I.rop3 !== v0 && I.rop3 !== L0 && typeof window < "u" && (window.__pptSdkEmfBitmapLog || (window.__pptSdkEmfBitmapLog = [])).push(`rop3=0x${I.rop3.toString(16)}`);
    const E = b0(I.data, I.offBmi, I.cbBmi, I.offBits, I.cbBits);
    return E ? `<image x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}" href="${E.url}" preserveAspectRatio="none"/>` : "";
  }), o = (I) => String(I).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), x = (I) => ka.normalizeFontFamily(I.face || "Times New Roman", I.weight >= 700), d = (I) => s > 0 ? {
    fontFamily: x(I.font),
    fontSize: I.font.height * s,
    bold: I.font.weight >= 700,
    italic: !!I.font.italic
  } : null, y = (I, E, Z) => {
    const T = I.text.charCodeAt(Z), q = T >= 55296 && T <= 57343;
    return E && !q ? ka.measureOfficeGlyph(I.text[Z], E) / s : Math.abs(I.dxs[Z] || 0);
  };
  for (const I of r.texts) {
    const E = d(I), Z = I.text.length, T = new Array(Z);
    T[0] = I.x;
    for (let q = 0; q < Z - 1; q += 1)
      T[q + 1] = T[q] + y(I, E, q);
    I.positions = T, I.advanceTotal = Z > 1 ? T[Z - 1] - T[0] + y(I, E, Z - 2) : 0;
  }
  const u = /* @__PURE__ */ new Map();
  for (const I of r.texts)
    I.text.length < 2 || !I.advanceTotal || (u.has(I.y) || u.set(I.y, []), u.get(I.y).push(I));
  for (const I of u.values()) {
    if (I.length < 2) continue;
    I.sort((Z, T) => Z.x - T.x);
    let E = null;
    for (const Z of I) {
      if (E !== null && Math.abs(Z.x - E) <= 1) {
        const T = E - Z.x;
        Z.x += T;
        for (let q = 0; q < Z.positions.length; q += 1) Z.positions[q] += T;
      }
      E = Z.x + Z.advanceTotal;
    }
  }
  const p = [
    // 位图（STRETCHDIBITS）排在填充/线条/文字之前：GDI 按记录顺序绘制，
    // 而这些位图是作为底图贴上去的（image5.emf 里它们之后只有一条 NOP 的 BITBLT）。
    ...f,
    ...r.fills.filter((I) => I.color).map((I) => `<rect x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}" fill="${I.color}"/>`),
    ...r.lines.map((I) => `<line x1="${I.x1}" y1="${I.y1}" x2="${I.x2}" y2="${I.y2}" stroke="${I.color}" stroke-width="${I.width}"/>`),
    ...r.texts.map((I) => {
      const E = I.font;
      I.align & 6;
      const Z = I.align & 24, T = Z === 24 || Z === 8 ? I.y : I.y + E.height * 0.8, q = [
        `x="${I.x}"`,
        `y="${T}"`,
        `font-family="${o(x(E))}"`,
        `font-size="${E.height}"`,
        `font-weight="${E.weight >= 700 ? "700" : "400"}"`,
        `font-style="${E.italic ? "italic" : "normal"}"`,
        `fill="${I.color}"`
      ];
      (E.underline || E.strikeout) && q.push(`text-decoration="${[E.underline ? "underline" : "", E.strikeout ? "line-through" : ""].filter(Boolean).join(" ")}"`);
      const D = I.dxs;
      if (I.positions && D && D.length === I.text.length && D.some((C) => C !== 0)) {
        const C = [];
        for (let tt = 0; tt < I.text.length; tt += 1)
          C.push(`<tspan x="${I.positions[tt]}">${o(I.text[tt])}</tspan>`);
        return `<text ${q.join(" ")}>${C.join("")}</text>`;
      }
      if (D && D.length > 0) {
        const C = D.reduce((tt, Q) => tt + Math.abs(Q), 0);
        C > 0 && q.push(`textLength="${C}" lengthAdjust="spacing"`);
      }
      return `<text ${q.join(" ")}>${o(I.text)}</text>`;
    })
  ].join(""), [w, A, b, M] = n.bounds;
  let v = Math.min(w, b), N = Math.min(A, M), S = Math.max(w, b), B = Math.max(A, M);
  if (n.frame) {
    const [I, E, Z, T] = n.frame;
    Z - I >= 1 && T - E >= 1 && (v = I, N = E, S = Z, B = T);
  }
  const F = S - v, L = B - N;
  for (const I of r.lines)
    v = Math.min(v, I.x1, I.x2), S = Math.max(S, I.x1, I.x2), N = Math.min(N, I.y1, I.y2), B = Math.max(B, I.y1, I.y2);
  if (S - v < 1 || B - N < 1) return null;
  const j = Math.max((S - v) / F, (B - N) / L) - 1;
  return j > 0.01 && typeof window < "u" && (window.__pptSdkEmfSpillLog || (window.__pptSdkEmfSpillLog = [])).push(Math.round(j * 1e3) / 10), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${v} ${N} ${S - v} ${B - N}" preserveAspectRatio="none">${p}</svg>`;
}
function M0(t, a = 0) {
  try {
    const n = R0(t, a);
    if (!n) return null;
    const e = new TextEncoder().encode(n);
    let s = "";
    for (const r of e) s += String.fromCharCode(r);
    return `data:image/svg+xml;base64,${btoa(s)}`;
  } catch (n) {
    return console.warn("EMF 解析失败", n), null;
  }
}
function Qn(t, a, n = !1) {
  if (n) {
    for (let e = t.length - a.length; e >= 0; e -= 1) {
      let s = !0;
      for (let r = 0; r < a.length; r += 1)
        if (t[e + r] !== a[r]) {
          s = !1;
          break;
        }
      if (s) return e;
    }
    return -1;
  }
  for (let e = 0; e <= t.length - a.length; e += 1) {
    let s = !0;
    for (let r = 0; r < a.length; r += 1)
      if (t[e + r] !== a[r]) {
        s = !1;
        break;
      }
    if (s) return e;
  }
  return -1;
}
const $0 = Symbol("optional-capability-unavailable");
function k0({ name: t, load: a }) {
  if (!t.trim())
    throw new Error("createOptionalCapability: name 必须是非空字符串");
  if (typeof a != "function")
    throw new Error(`createOptionalCapability(${t}): load 必须是函数`);
  let n = "idle", e = null, s = null, r = 0, l = 0, m = null;
  function c() {
    return n === "ready" ? Promise.resolve(e) : s || (r += 1, n = "loading", s = (async () => {
      const o = await a();
      return o === $0 ? (n = "idle", s = null, null) : (e = o, n = "ready", s = null, e);
    })().catch((o) => {
      throw s = null, n = "idle", l += 1, m = o instanceof Error ? o.message : String(o), o;
    }), s);
  }
  function i() {
    return {
      name: t,
      state: n,
      attempts: r,
      failures: l,
      unavailable: n === "idle" && r > 0 && l === 0,
      lastError: m
    };
  }
  function f() {
    n = "idle", e = null, s = null, r = 0, l = 0, m = null;
  }
  return {
    get: c,
    stats: i,
    reset: f,
    get state() {
      return n;
    }
  };
}
function j0(t) {
  const a = [37, 80, 68, 70, 45], n = [37, 37, 69, 79, 70], e = Qn(t, a), s = Qn(t, n, !0);
  return e < 0 || s <= e ? null : t.slice(e, s + n.length);
}
const Xe = k0({
  name: "pdfjs",
  load: async () => {
    const t = await import(
      /* @vite-ignore */
      new URL("pdf.min.mjs", ka.vendorBase).href
    );
    return t.GlobalWorkerOptions.workerSrc = new URL(
      "pdf.worker.min.mjs",
      ka.vendorBase
    ).href, t;
  }
});
let ra = null;
function _0(t) {
  if (!t || typeof t != "object" || typeof t.getDocument != "function")
    throw new Error("configurePdfJs(pdfjs): 必须是 pdf.js 模块对象（需要 getDocument()）");
  ra = t;
}
function Ve() {
  return ra ? "injected" : "vendor";
}
function Ye() {
  if (!ra) return "(vendor 路径，由引擎自己设置)";
  const t = ra.GlobalWorkerOptions && ra.GlobalWorkerOptions.workerSrc;
  return t ? String(t) : "(未设置)";
}
function C0() {
  return ra || Xe.get();
}
function S0() {
  return Xe.stats();
}
async function F0(t, a, n) {
  const r = await (await C0()).getDocument({ data: t }).promise;
  try {
    const l = await r.getPage(1), m = l.getViewport({ scale: 1 }), c = Math.max(
      0.1,
      Math.min(a / m.width, n / m.height)
    ), i = l.getViewport({ scale: c }), f = document.createElement("canvas");
    f.width = Math.max(1, Math.ceil(i.width)), f.height = Math.max(1, Math.ceil(i.height));
    const o = f.getContext("2d", { alpha: !0 });
    return await l.render({
      canvasContext: o,
      viewport: i,
      background: "rgba(0,0,0,0)"
    }).promise, f.toDataURL("image/png");
  } finally {
    await r.destroy();
  }
}
function Ic() {
  return [S0(), o0()];
}
function E0(t) {
  return new Promise((a, n) => {
    const e = new Image();
    e.onload = () => a(e), e.onerror = () => n(new Error(
      `clrChange: 图片解码失败 len=${String(t).length} head=${String(t).slice(0, 60)}`
    )), e.src = t;
  });
}
function Jn(t) {
  return Number.isFinite(t) && t > 0;
}
async function I0(t, a) {
  if (typeof t != "string" || !a || !a.from || !a.to || typeof document > "u") return null;
  const n = await E0(t), e = n.naturalWidth || n.width, s = n.naturalHeight || n.height;
  if (!Jn(e) || !Jn(s)) return null;
  const r = document.createElement("canvas");
  r.width = e, r.height = s;
  const l = r.getContext("2d", { willReadFrequently: !0 });
  if (!l) return null;
  l.drawImage(n, 0, 0);
  const m = l.getImageData(0, 0, e, s), c = m.data, { from: i, to: f } = a, o = Number.isFinite(a.tolerance) ? Math.max(0, a.tolerance) : 0;
  for (let x = 0; x < c.length; x += 4)
    Math.abs(c[x] - i.r) <= o && Math.abs(c[x + 1] - i.g) <= o && Math.abs(c[x + 2] - i.b) <= o && (c[x] = f.r, c[x + 1] = f.g, c[x + 2] = f.b, c[x + 3] = f.a);
  return l.putImageData(m, 0, 0), r.toDataURL("image/png");
}
async function Ke(t, a, n = 2048, e = 2048, s = 0, r = null, l = null) {
  if (a === "image/tiff" || a === "image/x-tiff")
    return f0(t, n, e);
  if (a === "image/x-emf" || a === "image/x-wmf") {
    if (a === "image/x-wmf") {
      const o = p0(t);
      if (o) return o;
    }
    if (a === "image/x-emf") {
      const o = M0(t, s);
      if (o) return o;
      const x = j0(t);
      if (x)
        try {
          return await F0(x, n, e);
        } catch (d) {
          console.warn("EMF 内嵌 PDF 渲染失败，回退到 GDI 解析", d), l && l({
            code: "media.embedded-pdf-fallback",
            message: `EMF 内嵌 PDF 渲染失败，已回退 GDI 解析（pdf.js 来源=${Ve()}、workerSrc=${Ye()}）：${String(d && d.message || d).slice(0, 200)}`
          });
        }
    }
    if (typeof EmfConverter > "u") return null;
    const f = t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength);
    try {
      return await (a === "image/x-emf" ? EmfConverter.convertEmfToDataUrl : EmfConverter.convertWmfToDataUrl)(f, n, e, { dpiScale: 2 });
    } catch (o) {
      return console.warn(`${a} 转换失败`, o), null;
    }
  }
  const m = ["image/png", "image/jpeg", "image/gif", "image/webp", "image/bmp"], i = m.includes(a) || a === "image/svg+xml" ? await i0(t, a) : null;
  if (!i || !r || !m.includes(a)) return i;
  try {
    return await I0(i, r) || i;
  } catch (f) {
    return console.warn("clrChange 应用失败，回退到原图", f), i;
  }
}
let ga = null;
function D0(t) {
  if (!t || typeof t != "object")
    throw new Error("configureChart(next): next 必须是对象");
  ga = t;
}
function Nt(t) {
  if (!ga || ga[t] === void 0 || ga[t] === null)
    throw new Error(
      `chart 模块未注入依赖 ${t} —— 调用方必须先 configureChart({ ${t}, ... })`
    );
  return ga[t];
}
const lt = {
  get attribute() {
    return Nt("attribute");
  },
  get childByName() {
    return Nt("childByName");
  },
  get descendantsByName() {
    return Nt("descendantsByName");
  },
  get firstDescendant() {
    return Nt("firstDescendant");
  },
  get escapeXml() {
    return Nt("escapeXml");
  },
  get identityAttributes() {
    return Nt("identityAttributes");
  },
  get measureStyledText() {
    return Nt("measureStyledText");
  },
  get normalizeFontFamily() {
    return Nt("normalizeFontFamily");
  },
  get parseFill() {
    return Nt("parseFill");
  },
  get transformAttribute() {
    return Nt("transformAttribute");
  },
  get defaultTheme() {
    return Nt("defaultTheme");
  }
}, T0 = ["accent1", "accent2", "accent3", "accent4", "accent5", "accent6"], Qe = 18, B0 = 22, P0 = 5.72, N0 = 0.6256, O0 = 0.3611, q0 = 0.6111, te = 0.4222, ae = 0.9361, ne = 0.6222, ee = 0.3722, xn = 15.65, Je = 1.0667, Xa = 2.01, la = 0.952, Oa = 1.221, se = 0.295, re = 1.5, yn = 2.25, Z0 = 0.75, z0 = 1 / 3, H0 = 0.2, U0 = 1.211, le = 6.8, W0 = 0.472, G0 = 0.8889, X0 = 0.5444, V0 = 0.3722, me = 0.55, Y0 = ["barChart", "lineChart", "pieChart", "areaChart", "doughnutChart"], K0 = ["radarChart", "scatterChart", "ofPieChart", "bubbleChart", "stockChart", "surfaceChart"];
function qa(t, a, n) {
  t && t.diagnostics && typeof t.diagnostics.add == "function" && t.diagnostics.add({ code: a, severity: "warn", message: n });
}
function Q0(t, a, n) {
  var F, L, j, g, P, I;
  if (!t) return null;
  const e = lt.firstDescendant(t, "chart"), s = e || t;
  let r = null, l = "", m = null;
  const c = [];
  let i = [];
  const f = Y0.filter((E) => lt.firstDescendant(s, E));
  if (f.length > 1 && qa(
    n,
    "chart.combo",
    `组合图：同时出现 ${f.map((E) => E.replace("Chart", "")).join("/")}`
  ), r = f.length ? f[0].replace("Chart", "") : null, f.length && lt.firstDescendant(s, f[0]), !r) {
    const E = K0.find((Z) => lt.firstDescendant(s, Z));
    return qa(
      n,
      "chart.unsupported-type",
      E ? `不支持的图表类型 ${E.replace("Chart", "")}：整图降级为不支持元素` : "图表无类型节点：整图降级为不支持元素"
    ), null;
  }
  r !== "bar" && r !== "line" && qa(
    n,
    "chart.approximated",
    `图表类型 ${r} 暂无原生渲染，按单系列柱状近似`
  );
  const o = Number(lt.attribute(lt.firstDescendant(s, "defRPr"), "sz", "")), x = Number.isFinite(o) && o > 0 ? o / 100 : Qe, d = lt.firstDescendant(s, "varyColors"), y = d ? lt.attribute(d, "val", "1") !== "0" : !0, u = lt.childByName(e, "legend"), p = u ? {
    pos: lt.attribute(lt.firstDescendant(u, "legendPos"), "val", "r"),
    overlay: lt.attribute(lt.firstDescendant(u, "overlay"), "val", "0") === "1"
  } : null, w = [...lt.descendantsByName(s, "valAx")].map((E) => {
    const Z = lt.firstDescendant(E, "numFmt"), T = lt.attribute(Z, "sourceLinked", "1") === "1";
    return {
      axPos: lt.attribute(lt.childByName(E, "axPos"), "val", "l"),
      numFmt: Z && !T ? lt.attribute(Z, "formatCode", "") : "",
      majorGridlines: !!lt.firstDescendant(E, "majorGridlines")
    };
  }), A = !!(w[0] && w[0].majorGridlines), b = lt.firstDescendant(s, "title");
  if (b) {
    const E = lt.firstDescendant(b, "tx");
    if (E) {
      const T = lt.firstDescendant(E, "v");
      T && T.textContent && (l = T.textContent.trim());
    }
    const Z = Number(lt.attribute(lt.firstDescendant(b, "defRPr"), "sz", ""));
    Number.isFinite(Z) && Z > 0 && (m = Z / 100);
  }
  const M = lt.firstDescendant(s, "ser");
  if (M) {
    const E = lt.firstDescendant(M, "cat"), Z = E ? lt.firstDescendant(E, "strCache") || lt.firstDescendant(E, "numCache") : null;
    Z && (i = [...lt.descendantsByName(Z, "pt")].map((T) => {
      var q, D;
      return ((D = (q = lt.firstDescendant(T, "v")) == null ? void 0 : q.textContent) == null ? void 0 : D.trim()) || "";
    }).filter((T) => T !== ""));
  }
  const v = /* @__PURE__ */ new Map();
  [...lt.descendantsByName(s, "valAx")].forEach((E, Z) => {
    v.set(lt.attribute(lt.childByName(E, "axId"), "val", ""), Z);
  });
  const N = [];
  let S = 0;
  for (const E of f) {
    const Z = lt.firstDescendant(s, E), T = E.replace("Chart", ""), q = [...lt.descendantsByName(Z, "axId")].map((Q) => lt.attribute(Q, "val", "")), D = q.length > 1 ? v.get(q[1]) ?? 0 : 0, C = lt.attribute(lt.childByName(Z, "marker"), "val", "1") !== "0", tt = { type: T, axisIndex: D, seriesIndexes: [] };
    for (const Q of lt.descendantsByName(Z, "ser")) {
      let J = "";
      const dt = lt.firstDescendant(Q, "tx");
      if (dt) {
        const $ = lt.firstDescendant(dt, "strCache") || lt.firstDescendant(dt, "numCache"), U = $ ? lt.firstDescendant($, "pt") : null, X = U ? lt.firstDescendant(U, "v") : null;
        X && X.textContent && (J = X.textContent.trim());
      }
      const wt = lt.firstDescendant(Q, "val"), mt = wt ? lt.firstDescendant(wt, "numCache") || lt.firstDescendant(wt, "strCache") : null, pt = mt && ((L = (F = lt.childByName(mt, "formatCode")) == null ? void 0 : F.textContent) == null ? void 0 : L.trim()) || "", V = mt ? [...lt.descendantsByName(mt, "pt")].map(($) => {
        const U = lt.firstDescendant($, "v"), X = Number(U == null ? void 0 : U.textContent);
        return Number.isFinite(X) ? X : 0;
      }) : [];
      if (!V.length) continue;
      const K = lt.parseFill(lt.childByName(Q, "spPr"), null, a, null), ht = {};
      for (const $ of lt.descendantsByName(Q, "dPt")) {
        const U = Number(lt.attribute(lt.childByName($, "idx"), "val", "")), X = lt.parseFill(lt.childByName($, "spPr"), null, a, null);
        Number.isInteger(U) && U >= 0 && X && X !== "none" && (ht[U] = X);
      }
      const ot = lt.childByName(Q, "marker");
      let h = lt.attribute(lt.firstDescendant(ot, "symbol"), "val", "");
      h || (h = C ? "auto" : "none");
      const H = lt.childByName(Q, "dLbls") || lt.childByName(Z, "dLbls"), z = ($) => lt.attribute(lt.firstDescendant(H, $), "val", "0") === "1", k = H ? lt.childByName(H, "numFmt") : null, R = {
        showVal: z("showVal"),
        showCatName: z("showCatName"),
        showSerName: z("showSerName"),
        pos: H ? lt.attribute(lt.childByName(H, "dLblPos"), "val", "") : "",
        numFmt: k ? lt.attribute(k, "formatCode", "") : ""
      };
      tt.seriesIndexes.push(S), S += 1, c.push({
        name: J,
        values: V,
        color: K && K !== "none" ? K : null,
        markerSymbol: h,
        showValues: R.showVal,
        labels: R,
        pointColors: ht,
        axisIndex: D,
        sourceNumFmt: pt
      });
    }
    tt.seriesIndexes.length && N.push(tt);
  }
  for (let E = 0; E < w.length; E += 1) {
    if (w[E].numFmt) continue;
    const Z = c.find((T) => (T.axisIndex ?? 0) === E && T.sourceNumFmt);
    Z && (w[E].numFmt = Z.sourceNumFmt);
  }
  if (!c.length) return null;
  const B = lt.attribute(lt.firstDescendant(e, "autoTitleDeleted"), "val", "0") === "1";
  return !l && !B && c.length === 1 && c[0].name && (l = c[0].name), c.some((E) => E.values.some((Z) => Z < 0)) && qa(
    n,
    "chart.negative-value",
    "系列含负值：值轴下限截到 0，负值柱/点静默变 0 高"
  ), {
    chartType: r,
    title: l,
    titlePt: m,
    basePt: x,
    // 配色与字体在**解析期**解析好：renderChart 拿不到 theme（渲染层不穿 theme 参数），
    // 而这两样都必须来自主题（此前是模块级硬编码，这也是颜色错在根上的原因）。
    palette: T0.map((E) => a == null ? void 0 : a[E]).filter(Boolean),
    fontFamily: lt.normalizeFontFamily([(g = (j = a == null ? void 0 : a.fonts) == null ? void 0 : j.minor) == null ? void 0 : g.latin, (I = (P = a == null ? void 0 : a.fonts) == null ? void 0 : P.minor) == null ? void 0 : I.eastAsian], !1),
    varyColors: y,
    legend: p,
    majorGridlines: A,
    categories: i,
    series: c,
    // R44：值轴数组（次轴 combo 有 2 个）+ 类型分组（combo 逐类型渲染的依据）
    axes: w,
    typeGroups: N
  };
}
function J0(t, a, n) {
  const e = {
    fontFamily: n,
    fontSize: a,
    bold: !1,
    italic: !1,
    letterSpacing: 0
  };
  let s = 0;
  for (const r of t.series)
    r.name && (s = Math.max(s, lt.measureStyledText(r.name, e)));
  return a * Je + Xa * 96 / 72 + s;
}
function ce(t, a) {
  return a === "0%" ? `${Math.round(t * 100)}%` : a === "0.0%" ? `${(t * 100).toFixed(1)}%` : a === "0.00%" ? `${(t * 100).toFixed(2)}%` : a === "0" ? String(Math.round(t)) : a === "0.0" ? t.toFixed(1) : a === "0.00" ? t.toFixed(2) : wa(t);
}
function wa(t) {
  return t >= 1e4 ? (t / 1e3).toFixed(0) + "k" : t >= 1e3 ? (t / 1e3).toFixed(1) + "k" : String(Math.round(t * 10) / 10);
}
function tr(t) {
  var z, k, R;
  const a = t.chart;
  if (!a) return "";
  const { x: n, y: e, width: s, height: r } = t, l = ($) => $ * 96 / 72, m = l(a.basePt || Qe), c = a.fontFamily || "Arial", i = (z = a.palette) != null && z.length ? a.palette : [lt.defaultTheme.accent1], f = {
    fontFamily: c,
    fontSize: m,
    bold: !1,
    italic: !1,
    letterSpacing: 0
  }, o = "#000000", x = l(Z0), d = a.series, y = a.categories.length ? a.categories : d[0].values.map(($, U) => `${U + 1}`), u = Math.max(1, y.length), p = d.length, A = ((k = a.axes) != null && k.length ? a.axes : [{ axPos: "l", numFmt: "", majorGridlines: a.majorGridlines }]).map(($, U) => {
    const X = d.filter((yt) => (yt.axisIndex ?? 0) === U).flatMap((yt) => yt.values), O = Math.max(...X.length ? X : [0], 0), Y = ar(O), et = Y * (Math.floor(O / Y + 1e-9) + 1), at = Math.max(1, Math.round(et / Y)), rt = [];
    for (let yt = 0; yt <= at; yt += 1) rt.push(Y * yt);
    return {
      ax: $,
      chartMax: et,
      tickValues: rt,
      format: (yt) => $.numFmt ? ce(yt, $.numFmt) : wa(yt)
    };
  }), b = ($) => {
    const U = A[$] || A[0];
    return (X) => D + tt - X / U.chartMax * tt;
  }, M = l(P0), v = m * N0, N = A[0], S = Math.max(
    ...N.tickValues.map(($) => lt.measureStyledText(N.format($), f))
  ), B = A[1] || null, F = B ? Math.max(...B.tickValues.map(($) => lt.measureStyledText(B.format($), f))) : 0, L = a.title ? l(a.titlePt ?? B0) : 0, j = a.legend ? J0(a, m, c) : 0, g = !!(a.legend && a.legend.pos === "b" && !a.legend.overlay), P = m * O0 + S + v + M, I = B ? m * V0 + F + v + M : m * q0 + (a.legend && !g ? l(xn) + j : 0), E = a.title ? m * te + L * Oa + m * ae : m * G0, Z = g ? X0 : ee, T = m * ne + m * Oa + m * Z + (g ? m * W0 + m * Oa : 0), q = n + P, D = e + E, C = Math.max(10, s - P - I), tt = Math.max(10, r - E - T), Q = b(0), J = B ? b(1) : Q, dt = C / u, wt = ($) => q + dt * ($ + 0.5), mt = Q(0), pt = mt + m * ne + m * la, V = ($, U) => `font-family="${lt.escapeXml(c)}" font-size="${$.toFixed(2)}" fill="${o}"` + (U ? ` text-anchor="${U}"` : ""), K = [];
  if (a.majorGridlines)
    for (const $ of N.tickValues) {
      const U = Q($);
      K.push(
        `<line x1="${q.toFixed(2)}" y1="${U.toFixed(2)}" x2="${(q + C).toFixed(2)}" y2="${U.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
      );
    }
  for (const $ of N.tickValues) {
    const U = Q($);
    K.push(
      `<line x1="${q.toFixed(2)}" y1="${U.toFixed(2)}" x2="${(q - M).toFixed(2)}" y2="${U.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
    ), K.push(
      `<text x="${(q - M - v).toFixed(2)}" y="${(U + m * se).toFixed(2)}" ${V(m, "end")}>${lt.escapeXml(N.format($))}</text>`
    );
  }
  if (K.push(
    `<line x1="${q.toFixed(2)}" y1="${D.toFixed(2)}" x2="${q.toFixed(2)}" y2="${mt.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
  ), B) {
    if (B.ax.majorGridlines)
      for (const $ of B.tickValues) {
        const U = J($);
        K.push(
          `<line x1="${q.toFixed(2)}" y1="${U.toFixed(2)}" x2="${(q + C).toFixed(2)}" y2="${U.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
        );
      }
    for (const $ of B.tickValues) {
      const U = J($);
      K.push(
        `<line x1="${(q + C).toFixed(2)}" y1="${U.toFixed(2)}" x2="${(q + C + M).toFixed(2)}" y2="${U.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
      ), K.push(
        `<text x="${(q + C + M + v).toFixed(2)}" y="${(U + m * se).toFixed(2)}" ${V(m, "start")}>${lt.escapeXml(B.format($))}</text>`
      );
    }
    K.push(
      `<line x1="${(q + C).toFixed(2)}" y1="${D.toFixed(2)}" x2="${(q + C).toFixed(2)}" y2="${mt.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
    );
  }
  a.majorGridlines || K.push(
    `<line x1="${q.toFixed(2)}" y1="${mt.toFixed(2)}" x2="${(q + C).toFixed(2)}" y2="${mt.toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
  );
  for (let $ = 0; $ <= u; $ += 1) {
    const U = q + dt * $;
    K.push(
      `<line x1="${U.toFixed(2)}" y1="${mt.toFixed(2)}" x2="${U.toFixed(2)}" y2="${(mt + M).toFixed(2)}" stroke="${o}" stroke-width="${x.toFixed(2)}"/>`
    );
  }
  for (let $ = 0; $ < u; $ += 1)
    K.push(
      `<text x="${wt($).toFixed(2)}" y="${pt.toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(String(y[$]))}</text>`
    );
  const ht = (R = a.typeGroups) != null && R.length ? a.typeGroups : [{ type: a.chartType, axisIndex: 0, seriesIndexes: d.map(($, U) => U) }], ot = /* @__PURE__ */ new Map();
  for (const $ of ht) $.seriesIndexes.forEach((U, X) => ot.set(U, X));
  const h = ($, U) => {
    var et;
    const X = d[$], O = (et = X.pointColors) == null ? void 0 : et[U];
    if (O) return O;
    if (X.color) return X.color;
    const Y = a.varyColors && p === 1 ? U : ot.get($) ?? $;
    return i[Y % i.length];
  }, H = ($, U, X, O) => {
    const Y = $.labels || { showVal: $.showValues, showCatName: !1, showSerName: !1 };
    if (!Y.showVal && !Y.showCatName && !Y.showSerName) return;
    const et = wt(X), at = Y.numFmt ? ce($.values[X] ?? 0, Y.numFmt) : wa($.values[X] ?? 0);
    if (!Y.showCatName && !Y.showSerName) {
      K.push(
        `<text x="${et.toFixed(2)}" y="${(O + m * la).toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(at)}</text>`
      );
      return;
    }
    const rt = [
      Y.showSerName ? $.name : "",
      Y.showCatName ? String(y[X] ?? "") : ""
    ].filter(Boolean).join(", ") + (Y.showVal ? "," : ""), yt = O - m * (H0 + 0.269);
    if (Y.showVal && K.push(
      `<text x="${et.toFixed(2)}" y="${yt.toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(at)}</text>`
    ), rt) {
      const _ = yt - m * U0;
      K.push(
        `<text x="${et.toFixed(2)}" y="${_.toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(rt)}</text>`
      );
    }
  };
  for (const $ of ht) {
    const U = $.axisIndex === 1 && B ? J : Q;
    if ($.type === "bar") {
      const X = dt / (1 + re), O = X / $.seriesIndexes.length;
      for (let Y = 0; Y < u; Y += 1) {
        const et = q + dt * Y + (dt - X) / 2;
        $.seriesIndexes.forEach((at, rt) => {
          const yt = d[at].values[Y] ?? 0, _ = et + rt * O, W = U(yt);
          K.push(
            `<rect x="${_.toFixed(2)}" y="${W.toFixed(2)}" width="${O.toFixed(2)}" height="${Math.max(0, mt - W).toFixed(2)}" fill="${h(at, Y)}"/>`
          ), d[at].labels ? H(d[at], at, Y, W) : d[at].showValues && K.push(
            `<text x="${(_ + O / 2).toFixed(2)}" y="${(W + m * la).toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(wa(yt))}</text>`
          );
        });
      }
    } else if ($.type === "line") {
      const X = l(yn);
      for (const O of $.seriesIndexes) {
        const Y = d[O], et = h(O, O), at = Y.values.map((yt, _) => [wt(_), U(yt)]), rt = at.map((yt, _) => `${_ === 0 ? "M" : "L"} ${yt[0].toFixed(2)} ${yt[1].toFixed(2)}`).join(" ");
        if (K.push(`<path d="${rt}" fill="none" stroke="${et}" stroke-width="${X.toFixed(2)}" stroke-linejoin="round"/>`), Y.markerSymbol === "auto") {
          const yt = l(le);
          for (const _ of at)
            K.push(
              `<rect x="${(_[0] - yt / 2).toFixed(2)}" y="${(_[1] - yt / 2).toFixed(2)}" width="${yt.toFixed(2)}" height="${yt.toFixed(2)}" fill="${et}"/>`
            );
        } else if (Y.markerSymbol && Y.markerSymbol !== "none") {
          const yt = X * 1.6;
          for (const _ of at)
            K.push(`<circle cx="${_[0].toFixed(2)}" cy="${_[1].toFixed(2)}" r="${yt.toFixed(2)}" fill="${et}"/>`);
        }
        if (Y.showValues)
          for (let yt = 0; yt < at.length; yt += 1)
            K.push(
              `<text x="${at[yt][0].toFixed(2)}" y="${(at[yt][1] - m * z0).toFixed(2)}" ${V(m, "middle")}>${lt.escapeXml(wa(Y.values[yt]))}</text>`
            );
      }
    } else {
      const X = dt / (1 + re);
      for (let O = 0; O < u; O += 1) {
        const Y = $.seriesIndexes[0] ?? 0, et = d[Y].values[O] ?? 0, at = wt(O) - X / 2, rt = U(et);
        K.push(
          `<rect x="${at.toFixed(2)}" y="${rt.toFixed(2)}" width="${X.toFixed(2)}" height="${Math.max(0, mt - rt).toFixed(2)}" fill="${h(Y, O)}"/>`
        );
      }
    }
  }
  if (a.title) {
    const $ = e + m * te + L * la;
    K.push(
      `<text x="${(n + s / 2).toFixed(2)}" y="${$.toFixed(2)}" text-anchor="middle" font-family="${lt.escapeXml(c)}" font-size="${L.toFixed(2)}" font-weight="700" fill="${o}">${lt.escapeXml(a.title)}</text>`
    );
  }
  if (a.legend && !a.legend.overlay) {
    const $ = d.filter((O) => O.name), U = m * Je, X = m * Oa;
    if (g) {
      const O = l(Xa), Y = l(xn), et = $.map((W) => U + O + lt.measureStyledText(W.name, f)), at = et.reduce((W, nt) => W + nt, 0) + Y * ($.length - 1);
      let rt = n + s / 2 - at / 2;
      const yt = e + r - m * ee - X, _ = yt + X / 2;
      $.forEach((W, nt) => {
        const ct = h(d.indexOf(W), nt);
        if (a.chartType === "line" || ht.some((ft) => ft.type === "line" && ft.seriesIndexes.includes(d.indexOf(W)))) {
          const ft = _;
          K.push(
            `<line x1="${rt.toFixed(2)}" y1="${ft.toFixed(2)}" x2="${(rt + U).toFixed(2)}" y2="${ft.toFixed(2)}" stroke="${ct}" stroke-width="${l(yn).toFixed(2)}"/>`
          );
          const it = l(le);
          K.push(
            `<rect x="${(rt + U / 2 - it / 2).toFixed(2)}" y="${(ft - it / 2).toFixed(2)}" width="${it.toFixed(2)}" height="${it.toFixed(2)}" fill="${ct}"/>`
          );
        } else
          K.push(
            `<rect x="${rt.toFixed(2)}" y="${(_ - m * me / 2).toFixed(2)}" width="${U.toFixed(2)}" height="${(m * me).toFixed(2)}" fill="${ct}"/>`
          );
        K.push(
          `<text x="${(rt + U + l(Xa)).toFixed(2)}" y="${(yt + m * la).toFixed(2)}" ${V(m)}>${lt.escapeXml(W.name)}</text>`
        ), rt += et[nt] + Y;
      });
    } else {
      const O = q + C + l(xn), Y = O + U + l(Xa), at = ((a.title ? e + E - m * ae : e) + e + r) / 2 - X * $.length / 2;
      $.forEach((rt, yt) => {
        const _ = h(d.indexOf(rt), yt), W = at + X * (yt + 0.5);
        a.chartType === "line" ? K.push(
          `<line x1="${O.toFixed(2)}" y1="${W.toFixed(2)}" x2="${(O + U).toFixed(2)}" y2="${W.toFixed(2)}" stroke="${_}" stroke-width="${l(yn).toFixed(2)}"/>`
        ) : K.push(
          `<rect x="${O.toFixed(2)}" y="${(W - m * 0.42).toFixed(2)}" width="${U.toFixed(2)}" height="${(m * 0.84).toFixed(2)}" fill="${_}"/>`
        ), K.push(
          `<text x="${Y.toFixed(2)}" y="${(at + X * yt + m * la).toFixed(2)}" ${V(m)}>${lt.escapeXml(rt.name)}</text>`
        );
      });
    }
  }
  return `<g${lt.identityAttributes(t)}${lt.transformAttribute(t)} data-chart="${lt.escapeXml(a.chartType)}">${K.join("")}</g>`;
}
function ar(t) {
  if (t <= 0) return 1;
  const a = t / 6, n = 10 ** Math.floor(Math.log10(a)), e = a / n;
  return (e <= 1 ? 1 : e <= 2 ? 2 : e <= 2.5 ? 2.5 : 5) * n;
}
let Aa = null;
function nr(t) {
  if (!t || typeof t != "object")
    throw new Error("configureGeometry(next): next 必须是对象");
  Aa = t;
}
function er(t) {
  if (!Aa || Aa[t] === void 0 || Aa[t] === null)
    throw new Error(
      `geometry 模块未注入依赖 ${t} —— 调用方必须先 configureGeometry({ ${t} })`
    );
  return Aa[t];
}
const kn = {
  get escapeXml() {
    return er("escapeXml");
  }
};
function Ht(t) {
  const a = [];
  if (t.rotation && a.push(
    `rotate(${t.rotation} ${t.x + t.width / 2} ${t.y + t.height / 2})`
  ), t.flipH || t.flipV) {
    const n = t.flipH ? -1 : 1, e = t.flipV ? -1 : 1;
    a.push(
      `translate(${t.x + t.width / 2} ${t.y + t.height / 2}) scale(${n} ${e}) translate(${-t.x - t.width / 2} ${-t.y - t.height / 2})`
    );
  }
  return a.length ? ` transform="${a.join(" ")}"` : "";
}
function sr(t) {
  return !!t.flipH == !!t.flipV ? "" : Ht({ ...t, rotation: 0, flipH: !0, flipV: !1 });
}
function ie(t, a, n, e, s, r, l) {
  const m = a + e / 2, c = Math.min(e / 4, n * 0.5), i = t + n / 2;
  return s === "left" ? `<path d="M ${t + n} ${a} Q ${i} ${a} ${i} ${a + c} L ${i} ${m - c} Q ${i} ${m} ${t} ${m} Q ${i} ${m} ${i} ${m + c} L ${i} ${a + e - c} Q ${i} ${a + e} ${t + n} ${a + e}" fill="none" ${l}/>` : `<path d="M ${t} ${a} Q ${i} ${a} ${i} ${a + c} L ${i} ${m - c} Q ${i} ${m} ${t + n} ${m} Q ${i} ${m} ${i} ${m + c} L ${i} ${a + e - c} Q ${i} ${a + e} ${t} ${a + e}" fill="none" ${l}/>`;
}
function rr(t, a, n, e, s = 0.2) {
  const r = Math.min(n * s, e * 1.3);
  return `M ${t + r} ${a} L ${t + n} ${a} L ${t + n - r} ${a + e} L ${t} ${a + e} Z`;
}
function jn(t, a, n, e, s, r, l = 0) {
  const m = l;
  return r === "right" ? s === 1 ? `M ${t} ${a} H ${t + n - m} V ${a + e}` : `M ${t} ${a} H ${t + n / 2} V ${a + e} H ${t + n - m}` : r === "down" ? s === 1 ? `M ${t} ${a} V ${a + e - m} H ${t + n}` : `M ${t} ${a} V ${a + e / 2} H ${t + n} V ${a + e - m}` : r === "left" ? s === 1 ? `M ${t + n} ${a} H ${t + m} V ${a + e}` : `M ${t + n} ${a} H ${t + n / 2} V ${a + e} H ${t + m}` : s === 1 ? `M ${t} ${a + e} V ${a + m} H ${t + n}` : `M ${t} ${a + e} V ${a + e / 2} H ${t + n} V ${a + m}`;
}
function _n(t, a) {
  return Math.abs(t) > Math.abs(a) * 1.2 ? t >= 0 ? "right" : "left" : Math.abs(a) > Math.abs(t) * 1.2 ? a >= 0 ? "down" : "up" : t >= 0 ? "right" : "down";
}
function oe(t, a, n, e, s, r, l, m = {}) {
  const c = l ? e * 0.86 : e, i = (d) => t + n * d, f = (d) => a + c * d, o = [
    `M ${i(0.08)} ${f(0.64)}`,
    `C ${i(-0.01)} ${f(0.58)} ${i(0)} ${f(0.44)} ${i(0.11)} ${f(0.4)}`,
    `C ${i(0.05)} ${f(0.29)} ${i(0.14)} ${f(0.17)} ${i(0.27)} ${f(0.2)}`,
    `C ${i(0.29)} ${f(0.07)} ${i(0.44)} ${f(0.02)} ${i(0.53)} ${f(0.14)}`,
    `C ${i(0.63)} ${f(0.03)} ${i(0.79)} ${f(0.08)} ${i(0.81)} ${f(0.22)}`,
    `C ${i(0.94)} ${f(0.17)} ${i(1.02)} ${f(0.3)} ${i(0.96)} ${f(0.41)}`,
    `C ${i(1.04)} ${f(0.49)} ${i(0.99)} ${f(0.64)} ${i(0.88)} ${f(0.65)}`,
    `C ${i(0.92)} ${f(0.78)} ${i(0.8)} ${f(0.89)} ${i(0.68)} ${f(0.82)}`,
    `C ${i(0.59)} ${f(0.96)} ${i(0.42)} ${f(0.97)} ${i(0.34)} ${f(0.84)}`,
    `C ${i(0.22)} ${f(0.93)} ${i(0.08)} ${f(0.84)} ${i(0.12)} ${f(0.73)}`,
    `C ${i(0.04)} ${f(0.75)} ${i(-0.01)} ${f(0.68)} ${i(0.08)} ${f(0.64)} Z`
  ].join(" ");
  let x = "";
  if (l) {
    const d = Math.max(0.18, Math.min(0.82, 0.5 + Number(m.adj1 || 0) / 1e5)), y = d < 0.5 ? -1 : 1, u = t + n * (d - y * 0.035), p = t + n * d;
    x = [
      `<ellipse cx="${u}" cy="${a + e * 0.875}" rx="${n * 0.052}" ry="${e * 0.052}" fill="${s}" ${r}/>`,
      `<ellipse cx="${p}" cy="${a + e * 0.965}" rx="${n * 0.03}" ry="${e * 0.03}" fill="${s}" ${r}/>`
    ].join("");
  }
  return `<path d="${o}" fill="${s}" ${r}/>${x}`;
}
function lr(t, a, n, e) {
  const s = t + n * 0.72;
  return `M ${t} ${a} H ${s} L ${t + n} ${a + e / 2} L ${s} ${a + e} H ${t} Z`;
}
function mr(t, a, n, e) {
  const s = t + n * 0.36, r = t + n * 0.72;
  return `M ${t} ${a} H ${r} L ${t + n} ${a + e / 2} L ${r} ${a + e} H ${t} L ${s} ${a + e / 2} Z`;
}
function cr(t, a, n, e, s = {}) {
  const r = Number.isFinite(s.adj1) ? s.adj1 : -20833, l = Number.isFinite(s.adj2) ? s.adj2 : 62500, m = Number.isFinite(s.adj3) ? s.adj3 : 16667, c = t + n * (0.5 + r / 1e5), i = a + e * (0.5 + l / 1e5), f = Math.min(n, e) * (m / 1e5), o = Math.min(n, e) * 0.16, x = a + e, d = t + n, y = i < a;
  if (i > x || !y && i >= a || y) {
    const b = Math.max(t + o, Math.min(d - o, c - f)), M = Math.max(b, Math.min(d - o, c + f));
    return y ? [
      `M ${b} ${a}`,
      `L ${c} ${i} L ${M} ${a}`,
      `H ${d - o} Q ${d} ${a} ${d} ${a + o}`,
      `V ${x - o} Q ${d} ${x} ${d - o} ${x}`,
      `H ${t + o} Q ${t} ${x} ${t} ${x - o}`,
      `V ${a + o} Q ${t} ${a} ${b} ${a} Z`
    ].join(" ") : [
      `M ${t + o} ${a}`,
      `H ${d - o} Q ${d} ${a} ${d} ${a + o}`,
      `V ${x - o} Q ${d} ${x} ${d - o} ${x}`,
      `H ${M} L ${c} ${Math.max(i, x)} L ${b} ${x}`,
      `H ${t + o} Q ${t} ${x} ${t} ${x - o}`,
      `V ${a + o} Q ${t} ${a} ${t + o} ${a} Z`
    ].join(" ");
  }
  const p = c > d ? d : t, w = Math.max(a + o, Math.min(x - o, i - f)), A = Math.max(w, Math.min(x - o, i + f));
  return [
    `M ${t + o} ${a}`,
    `H ${d - o} Q ${d} ${a} ${d} ${a + o}`,
    `V ${x - o} Q ${d} ${x} ${d - o} ${x}`,
    `H ${t + o} Q ${t} ${x} ${t} ${x - o}`,
    `V ${a + o} Q ${t} ${a} ${t + o} ${a} Z`,
    `M ${c} ${i} L ${p} ${w} L ${p} ${A} Z`
  ].join(" ");
}
function ir(t, a, n, e) {
  return [
    `M ${t + n / 2} ${a + e}`,
    `C ${t + n * 0.38} ${a + e * 0.86} ${t} ${a + e * 0.62} ${t} ${a + e * 0.3}`,
    `C ${t} ${a + e * 0.08} ${t + n * 0.27} ${a - e * 0.02} ${t + n / 2} ${a + e * 0.22}`,
    `C ${t + n * 0.73} ${a - e * 0.02} ${t + n} ${a + e * 0.08} ${t + n} ${a + e * 0.3}`,
    `C ${t + n} ${a + e * 0.62} ${t + n * 0.62} ${a + e * 0.86} ${t + n / 2} ${a + e} Z`
  ].join(" ");
}
function or(t, a, n, e, s = 5) {
  const r = t + n / 2, l = a + e / 2, m = n / 2, c = e / 2, i = m * 0.4, f = c * 0.4, o = [];
  for (let x = 0; x < s * 2; x += 1) {
    const d = -Math.PI / 2 + x * Math.PI / s, y = x % 2 === 0 ? m : i, u = x % 2 === 0 ? c : f;
    o.push(`${r + Math.cos(d) * y} ${l + Math.sin(d) * u}`);
  }
  return `M ${o.join(" L ")} Z`;
}
function fr(t, a, n, e) {
  return [
    `M ${t + n * (0.5 - 0.3 / 2)} ${a + e}`,
    `H ${t + n * (0.5 + 0.3 / 2)}`,
    `V ${a + e * 0.38}`,
    `H ${t + n * 0.72}`,
    `V ${a}`,
    `L ${t + n} ${a + e * 0.24}`,
    `L ${t + n * 0.72} ${a + e * 0.48}`,
    `H ${t + n * (0.5 + 0.3 / 2)}`,
    `V ${a + e * 0.38}`,
    `H ${t + n * (0.5 - 0.3 / 2)} Z`
  ].join(" ");
}
function fe(t, a) {
  const n = t.height * (a ? 0.86 : 1), e = t.width * (a ? 0.18 : t.width > n * 1.5 ? 0.12 : 0.15), s = n * 0.16;
  return {
    ...t,
    x: t.x + e,
    y: t.y + s,
    width: Math.max(1, t.width - e * 2),
    height: Math.max(1, n - s * 2),
    text: t.text ? {
      ...t.text,
      insetLeft: 0,
      insetRight: 0,
      insetTop: 0,
      insetBottom: 0
    } : null
  };
}
function Cn(t) {
  const a = t.dash ? ` stroke-dasharray="${t.dash}"` : "";
  return `stroke="${kn.escapeXml(t.color)}" stroke-width="${t.width}"${a}`;
}
const Ma = {
  shaftTrim: 0.99231,
  axial: 4.56333,
  // 箭尖 → 帽远端（含贝塞尔控制点，视口取外包）
  lateralHalf: 2.32104,
  // 侧向半宽（含贝塞尔控制点）
  // 原样抄自 PDF 的顶点表：**X = 侧向、Y = 轴向（原点 = 箭尖、向后为负）**。
  // 搬进 marker 空间时用 (X,Y) → (tipX + Y·sLen, tipY + X·sW)：
  // marker 的 **+x = 线的前进方向**，所以「向后」的 Y 必须映射到 −x。
  cmds: [
    ["M", 2.1819, -3.74038],
    ["L", 0, 0],
    ["L", -2.1819, -3.74038],
    ["C", -2.32102, -3.97891, -2.24047, -4.28507, -2.00193, -4.4242],
    ["C", -1.7634, -4.56333, -1.45724, -4.48278, -1.31811, -4.24424],
    ["L", 0.43189, -1.24424],
    ["L", -0.43189, -1.24424],
    ["L", 1.31811, -4.24424],
    ["C", 1.45727, -4.48278, 1.76342, -4.56333, 2.00193, -4.4242],
    ["C", 2.24047, -4.28507, 2.32104, -3.97891, 2.1819, -3.74038],
    ["Z"]
  ]
};
function dr(t, a, n, e) {
  const s = (r) => (Math.round(r * 1e4) / 1e4).toString();
  return Ma.cmds.map((r) => {
    let l = r[0];
    for (let m = 1; m < r.length; m += 2)
      l += ` ${s(n + r[m + 1] * a)} ${s(e + r[m] * t)}`;
    return l;
  }).join(" ");
}
function de(t, a, n) {
  const e = Za(t.w, 4), s = Za(t.len, 5);
  if (t.type === "triangle" || t.type === "stealth" || t.type === "diamond" || t.type === "oval")
    return `<marker id="${n}" markerWidth="${s}" markerHeight="${e}" refX="${s}" refY="${e / 2}" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M 0 0 L ${s} ${e / 2} L 0 ${e} Z" fill="${kn.escapeXml(a)}"/></marker>`;
  if (t.type === "arrow") {
    const r = Za(t.w, 1), l = Za(t.len, 1), m = 0.05, c = Ma.axial * l + m * 2, i = Ma.lateralHalf * 2 * r + m * 2, f = c - m, o = i / 2, x = f - Ma.shaftTrim * l, d = dr(r, l, f, o);
    return `<marker id="${n}" markerWidth="${c}" markerHeight="${i}" refX="${x}" refY="${o}" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="${d}" fill="${kn.escapeXml(a)}"/></marker>`;
  }
  return "";
}
const Za = (t, a) => t === "sm" ? a * 0.6 : t === "lg" ? a * 1.5 : a;
function xr(t) {
  var n, e;
  const a = Ma.shaftTrim;
  return {
    start: ((n = t == null ? void 0 : t.headEnd) == null ? void 0 : n.type) === "arrow" ? a * t.width : 0,
    end: ((e = t == null ? void 0 : t.tailEnd) == null ? void 0 : e.type) === "arrow" ? a * t.width : 0
  };
}
function yr(t, a = "line") {
  const n = [], e = [];
  if (t.headEnd) {
    const s = `arrow-start-${a}`;
    n.push(de(t.headEnd, t.color, s)), e.push(`marker-start="url(#${s})"`);
  }
  if (t.tailEnd) {
    const s = `arrow-end-${a}`;
    n.push(de(t.tailEnd, t.color, s)), e.push(`marker-end="url(#${s})"`);
  }
  return {
    defs: n.length ? `<defs>${n.join("")}</defs>` : "",
    attributes: e.join(" ")
  };
}
let ba = null;
function hr(t) {
  if (!t || typeof t != "object")
    throw new Error("configureDefs(next): next 必须是对象");
  ba = t;
}
function ya(t) {
  if (!ba || ba[t] === void 0 || ba[t] === null)
    throw new Error(
      `defs 模块未注入依赖 ${t} —— 调用方必须先 configureDefs({ ${t}, ... })`
    );
  return ba[t];
}
const Mt = {
  get attribute() {
    return ya("attribute");
  },
  get colorFromContainer() {
    return ya("colorFromContainer");
  },
  get descendantsByName() {
    return ya("descendantsByName");
  },
  get escapeXml() {
    return ya("escapeXml");
  },
  get firstDescendant() {
    return ya("firstDescendant");
  }
}, pr = 8, ur = {
  pct5: ["00000000", "00000010", "00000000", "00000000", "00000000", "00100000", "00000000", "00000000"],
  pct10: ["01000000", "00000000", "00000100", "00000000", "01000000", "00000000", "00000100", "00000000"],
  pct20: ["00000000", "01000100", "00000000", "00010001", "00000000", "01000100", "00000000", "00010001"],
  pct25: ["10001000", "00100010", "10001000", "00100010", "10001000", "00100010", "10001000", "00100010"],
  pct30: ["01010101", "00100010", "01010101", "10001000", "01010101", "00100010", "01010101", "10001000"],
  pct40: ["10001010", "01010101", "10101010", "01010101", "10101000", "01010101", "10101010", "01010101"],
  pct50: ["01010101", "10101010", "01010101", "10101010", "01010101", "10101010", "01010101", "10101010"],
  pct60: ["10101010", "11011101", "10101010", "01110111", "10101010", "11011101", "10101010", "01110111"],
  pct70: ["10111011", "11101110", "10111011", "11101110", "10111011", "11101110", "10111011", "11101110"],
  pct75: ["11111111", "11101110", "11111111", "10111011", "11111111", "11101110", "11111111", "10111011"],
  pct80: ["11111111", "11011111", "11111111", "11111101", "11111111", "11011111", "11111111", "11111101"],
  pct90: ["11111111", "11111111", "11110111", "11111111", "11111111", "11111111", "01111111", "11111111"],
  ltHorz: ["00000000", "00000000", "00000000", "11111111", "00000000", "00000000", "00000000", "11111111"],
  ltVert: ["01000100", "01000100", "01000100", "01000100", "01000100", "01000100", "01000100", "01000100"],
  ltDnDiag: ["00010001", "10001000", "01000100", "00100010", "00010001", "10001000", "01000100", "00100010"],
  ltUpDiag: ["10001000", "00010001", "00100010", "01000100", "10001000", "00010001", "00100010", "01000100"],
  dkHorz: ["11111111", "00000000", "00000000", "11111111", "11111111", "00000000", "00000000", "11111111"],
  dkVert: ["01100110", "01100110", "01100110", "01100110", "01100110", "01100110", "01100110", "01100110"],
  dkDnDiag: ["11001100", "01100110", "00110011", "10011001", "11001100", "01100110", "00110011", "10011001"],
  dkUpDiag: ["11001100", "10011001", "00110011", "01100110", "11001100", "10011001", "00110011", "01100110"],
  narHorz: ["00000000", "11111111", "00000000", "11111111", "00000000", "11111111", "00000000", "11111111"],
  narVert: ["10101010", "10101010", "10101010", "10101010", "10101010", "10101010", "10101010", "10101010"],
  dashHorz: ["00000000", "10000111", "00000000", "00000000", "00000000", "01111000", "00000000", "00000000"],
  dashVert: ["00000100", "01000000", "01000000", "01000000", "01000000", "00000100", "00000100", "00000100"],
  dashDnDiag: ["00000000", "00000000", "00000000", "00010001", "10001000", "01000100", "00100010", "00000000"],
  dashUpDiag: ["00000000", "00000000", "00000000", "10001000", "00010001", "00100010", "01000100", "00000000"],
  smConfetti: ["01000000", "00000100", "00100000", "00000001", "00001000", "10000000", "00010000", "00000010"],
  lgConfetti: ["00000110", "01100000", "01101100", "10001101", "10000001", "00011000", "11011000", "11000110"],
  smGrid: ["00100010", "00100010", "00100010", "11111111", "00100010", "00100010", "00100010", "11111111"],
  lgGrid: ["10000000", "10000000", "10000000", "10000000", "10000000", "10000000", "10000000", "11111111"],
  horzBrick: ["00000010", "11111111", "00100000", "00100000", "00100000", "11111111", "00000010", "00000010"],
  diagBrick: ["00000100", "00001100", "00010010", "00100001", "11000000", "10000000", "00000001", "00000010"],
  openDmnd: ["00010001", "00001010", "00000100", "00001010", "00010001", "10100000", "01000000", "10100000"],
  solidDmnd: ["11110111", "11100011", "11000001", "10000000", "00000000", "10000000", "11000001", "11100011"],
  dotGrid: ["00000000", "00100000", "00000000", "00100000", "00000000", "00100000", "00000000", "10101010"],
  weave: ["00010001", "10100010", "01000100", "00001010", "00010001", "10101000", "01000100", "00101010"],
  divot: ["00100000", "00010000", "00100000", "00000000", "00000001", "00000010", "00000001", "00000000"],
  shingle: ["00100100", "01000010", "10000001", "01100000", "00010000", "00001000", "00001000", "00011000"],
  sphere: ["01001100", "01111100", "01111100", "10111011", "11000100", "11000111", "11000111", "10111011"],
  wave: ["11000000", "00101001", "00000110", "00000000", "11000000", "00101001", "00000110", "00000000"],
  trellis: ["00110011", "11111111", "11001100", "11111111", "00110011", "11111111", "11001100", "11111111"],
  zigZag: ["00010010", "00100001", "11000000", "00001100", "00010010", "00100001", "11000000", "00001100"],
  cross: ["00000010", "11111111", "00000010", "00000010", "00000010", "00000010", "00000010", "00000010"],
  dnDiag: ["10000000", "01000000", "00100000", "00010000", "00001000", "00000100", "00000010", "00000001"],
  upDiag: ["00100000", "01000000", "10000000", "00000001", "00000010", "00000100", "00001000", "00010000"],
  wdDnDiag: ["00011100", "00001110", "00000111", "10000011", "11000001", "11100000", "01110000", "00111000"],
  wdUpDiag: ["00001110", "00011100", "00111000", "01110000", "11100000", "11000001", "10000011", "00000111"]
};
function gr() {
  return {
    gradient: /* @__PURE__ */ new Map(),
    gradientCounter: 0,
    duotone: /* @__PURE__ */ new Map(),
    lum: /* @__PURE__ */ new Map(),
    lumCounter: 0,
    shadow: /* @__PURE__ */ new Map(),
    shadowCounter: 0,
    reflection: /* @__PURE__ */ new Map(),
    reflectionCounter: 0,
    pattern: /* @__PURE__ */ new Map(),
    patternCounter: 0
  };
}
function wr(t, a) {
  if (!(a != null && a.dark) || !(a != null && a.light)) return null;
  const n = `${a.dark}|${a.light}`;
  if (t.duotone.has(n)) return t.duotone.get(n);
  const e = `duotone${t.duotone.size + 1}`;
  return t.duotone.set(n, e), t.duotone.set(e, a), e;
}
function Ar(t, a) {
  if (!Number.isFinite(a)) return null;
  const n = a.toFixed(5);
  if (t.lum.has(n)) return t.lum.get(n);
  const e = `lum${++t.lumCounter}`;
  return t.lum.set(n, e), t.lum.set(e, a), e;
}
function xe(t, a, n, e) {
  if (!a) return null;
  const s = e && e.w > 0 ? e.w : 1, r = e && e.h > 0 ? e.h : 1, l = `${s.toFixed(2)}x${r.toFixed(2)}`, m = ts(a) + "|" + JSON.stringify(n) + "|" + l;
  if (t.gradient.has(m)) return t.gradient.get(m);
  const c = `grad${++t.gradientCounter}`;
  return t.gradient.set(m, c), t.gradient.set(c, { gradient: a, theme: n, aspect: s / r }), c;
}
const ha = pr * 96 / 72;
function ye(t, a, n) {
  if (!a) return null;
  const e = Mt.attribute(a, "prst", ""), s = ur[e];
  if (!s) return null;
  const r = Mt.firstDescendant(a, "fgClr"), l = Mt.firstDescendant(a, "bgClr"), m = r && Mt.colorFromContainer(r, n) || "#000000", c = l && Mt.colorFromContainer(l, n) || "#ffffff", i = `${e}|${m}|${c}`;
  if (t.pattern.has(i)) return t.pattern.get(i);
  const f = `patt${++t.patternCounter}`;
  return t.pattern.set(i, f), t.pattern.set(f, { tile: s, fg: m, bg: c }), f;
}
function br(t) {
  const a = [], n = ha / 8, e = n.toFixed(6);
  for (const [s, r] of t.pattern.entries()) {
    if (typeof r == "string") continue;
    const { tile: l, fg: m, bg: c } = r;
    let i = "";
    for (let f = 0; f < 8; f += 1) {
      const o = l[f];
      for (let x = 0; x < 8; x += 1)
        o[x] === "1" && (i += `M${(x * n).toFixed(6)} ${(f * n).toFixed(6)}h${e}v${e}h-${e}z`);
    }
    a.push(
      `<pattern id="${s}" patternUnits="userSpaceOnUse" width="${ha}" height="${ha}"><rect width="${ha}" height="${ha}" fill="${Mt.escapeXml(c)}"/>` + (i ? `<path d="${i}" fill="${Mt.escapeXml(m)}"/>` : "") + "</pattern>"
    );
  }
  return a.join("");
}
function ts(t) {
  if (!t) return "";
  const a = [t.localName];
  for (let n = 0; n < t.attributes.length; n += 1) {
    const e = t.attributes[n];
    a.push(`${e.name}=${e.value}`);
  }
  for (const n of t.children || [])
    n.nodeType === 1 && a.push(ts(n));
  return a.join("/");
}
function vr(t, a) {
  const n = Mt.colorFromContainer(t, a) || "#000000";
  return /^#[0-9a-f]{8}$/i.test(n) ? n.slice(0, 7) : n;
}
function Lr(t) {
  const a = [], n = ' color-interpolation="linearRGB"';
  for (const [e, s] of t.gradient.entries())
    if (typeof s != "string") {
      const { gradient: r, theme: l, aspect: m } = s, c = m > 0 ? m : 1, i = Mt.firstDescendant(r, "lin"), f = Mt.firstDescendant(r, "rad"), o = Mt.firstDescendant(r, "path"), x = o ? Mt.attribute(o, "path", "") : "", d = [], y = Mt.descendantsByName(r, "gs").map((p) => ({
        pos: Math.max(0, Math.min(100, Number(Mt.attribute(p, "pos", 0)) / 1e3)),
        gs: p
      }));
      y.sort((p, w) => p.pos - w.pos);
      for (const { pos: p, gs: w } of y) {
        const A = Mt.firstDescendant(w, "alpha"), b = A ? Math.max(0, Math.min(1, Number(Mt.attribute(A, "val", 1e5)) / 1e5)) : 1, M = vr(w, l), v = b < 1 ? ` stop-opacity="${b}"` : "";
        d.push(`<stop offset="${p}%" stop-color="${M}"${v}/>`);
      }
      let u = "";
      if (i) {
        const p = Number(Mt.attribute(i, "ang", 162e5)) / 6e4, w = Mt.attribute(i, "scaled", "0") === "1", A = p * Math.PI / 180, b = Math.cos(A), M = w ? Math.sin(A) * c : Math.sin(A), v = Math.hypot(b, M) || 1, N = b / v, S = M / v, B = c * N, F = S, L = Math.abs(B) + Math.abs(F), j = B * B + F * F, g = B * L / (2 * j), P = F * L / (2 * j), I = 0.5 - g, E = 0.5 - P, Z = 0.5 + g, T = 0.5 + P;
        u = `<linearGradient${n} id="${e}" x1="${I.toFixed(6)}" y1="${E.toFixed(6)}" x2="${Z.toFixed(6)}" y2="${T.toFixed(6)}">${d.join("")}</linearGradient>`;
      } else if (o && x === "circle") {
        const p = Mt.firstDescendant(o, "fillToRect"), w = p ? Math.max(0, Math.min(1, Number(Mt.attribute(p, "l", 0)) / 1e5)) : 0.5, A = p ? Math.max(0, Math.min(1, Number(Mt.attribute(p, "t", 0)) / 1e5)) : 0.5;
        u = `<radialGradient${n} id="${e}" cx="50%" cy="50%" r="70.7107%" fx="${(w * 100).toFixed(4)}%" fy="${(A * 100).toFixed(4)}%">${d.join("")}</radialGradient>`;
      } else f ? u = `<radialGradient${n} id="${e}" cx="50%" cy="50%" r="70%">${d.join("")}</radialGradient>` : u = `<linearGradient${n} id="${e}" x1="0%" y1="0%" x2="100%" y2="0%">${d.join("")}</linearGradient>`;
      a.push(u);
    }
  for (const [e, s] of t.duotone.entries()) {
    if (typeof s == "string") continue;
    const r = s.dark.slice(1), l = s.light.slice(1), m = [0, 2, 4].map((f) => parseInt(r.slice(f, f + 2), 16) / 255), i = [0, 2, 4].map((f) => parseInt(l.slice(f, f + 2), 16) / 255).map((f, o) => f - m[o]);
    a.push(`<filter id="${e}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"/><feColorMatrix type="matrix" values="${i[0]} 0 0 0 ${m[0]} 0 ${i[1]} 0 0 ${m[1]} 0 0 ${i[2]} 0 ${m[2]} 0 0 0 1 0"/></filter>`);
  }
  for (const [e, s] of t.lum.entries()) {
    if (typeof s == "string") continue;
    const r = Math.max(0, s);
    a.push(`<filter id="${e}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${r} 0 0 0 0 0 ${r} 0 0 0 0 0 ${r} 0 0 0 0 0 1 0"/></filter>`);
  }
  return a.length ? `<defs>${a.join("")}</defs>` : "";
}
function Rr(t, a, n) {
  const e = `${a.dx.toFixed(3)}|${a.dy.toFixed(3)}|${a.blur.toFixed(3)}|${a.color}|${a.alpha.toFixed(4)}|${n.x.toFixed(2)},${n.y.toFixed(2)},${n.width.toFixed(2)},${n.height.toFixed(2)}`;
  if (t.shadow.has(e)) return t.shadow.get(e);
  const s = `shadow${++t.shadowCounter}`;
  return t.shadow.set(e, s), t.shadow.set(s, { shadow: a, region: n }), s;
}
function Mr(t) {
  const a = [];
  for (const [n, e] of t.shadow.entries()) {
    if (typeof e == "string") continue;
    const { shadow: s, region: r } = e;
    a.push(
      `<filter id="${Mt.escapeXml(n)}" filterUnits="userSpaceOnUse" x="${r.x.toFixed(2)}" y="${r.y.toFixed(2)}" width="${r.width.toFixed(2)}" height="${r.height.toFixed(2)}" color-interpolation-filters="sRGB"><feDropShadow dx="${s.dx.toFixed(3)}" dy="${s.dy.toFixed(3)}" stdDeviation="${s.blur.toFixed(3)}" flood-color="${Mt.escapeXml(s.color)}" flood-opacity="${s.alpha.toFixed(4)}"/></filter>`
    );
  }
  return a.length ? `<defs>${a.join("")}</defs>` : "";
}
function $r(t, a, n, e, s) {
  const r = `${a.startAlpha.toFixed(4)}|${a.endAlpha.toFixed(4)}|${a.lengthEm.toFixed(4)}|${a.blurPx.toFixed(3)}|${n.toFixed(2)}|${e.toFixed(2)}|${s.x.toFixed(2)},${s.y.toFixed(2)},${s.width.toFixed(2)},${s.height.toFixed(2)}`;
  if (t.reflection.has(r)) return t.reflection.get(r);
  const l = `refl${++t.reflectionCounter}`, m = { id: l, reflection: a, fontSize: n, axisY: e, region: s };
  return t.reflection.set(r, l), t.reflection.set(l, m), l;
}
function kr(t) {
  const a = [];
  for (const [n, e] of t.reflection.entries()) {
    if (typeof e == "string") continue;
    const { id: s, reflection: r, axisY: l, region: m } = e, c = r.lengthEm * e.fontSize, i = (f) => f.toFixed(2);
    a.push(
      `<linearGradient id="reflGrad-${s}" gradientUnits="userSpaceOnUse" x1="0" y1="${i(l)}" x2="0" y2="${i(l + c)}"><stop offset="0" stop-color="#ffffff" stop-opacity="${r.startAlpha.toFixed(4)}"/><stop offset="1" stop-color="#ffffff" stop-opacity="${r.endAlpha.toFixed(4)}"/></linearGradient>`
    ), a.push(
      `<filter id="reflBlur-${s}" filterUnits="userSpaceOnUse" x="${i(m.x)}" y="${i(m.y)}" width="${i(m.width)}" height="${i(m.height)}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${r.blurPx.toFixed(3)}"/></filter>`
    ), a.push(
      `<mask id="${s}" maskUnits="userSpaceOnUse" x="${i(m.x)}" y="${i(m.y)}" width="${i(m.width)}" height="${i(m.height)}"><rect x="${i(m.x)}" y="${i(m.y)}" width="${i(m.width)}" height="${i(m.height)}" fill="url(#reflGrad-${s})"/></mask>`
    );
  }
  return a.length ? `<defs>${a.join("")}</defs>` : "";
}
let va = null;
function jr(t) {
  if (!t || typeof t != "object")
    throw new Error("configureShape(next): next 必须是对象");
  va = t;
}
function he(t) {
  if (!va || va[t] === void 0 || va[t] === null)
    throw new Error(
      `shape 模块未注入依赖 ${t} —— 调用方必须先 configureShape({ ${t}, ... })`
    );
  return va[t];
}
const Xt = {
  get escapeXml() {
    return he("escapeXml");
  },
  get renderText() {
    return he("renderText");
  }
};
function Ut(t) {
  const a = t.spid ? ` data-spid="${Xt.escapeXml(t.spid)}"` : "", n = ` data-source="${Xt.escapeXml(t.sourceLevel || "slide")}"`, e = t.type ? ` data-type="${Xt.escapeXml(t.type)}"` : "", s = t.preset ? ` data-preset="${Xt.escapeXml(t.preset)}"` : "", r = t.label ? ` data-label="${Xt.escapeXml(t.label)}"` : "", l = t.progId ? ` data-progid="${Xt.escapeXml(t.progId)}"` : "", m = t.oleFallback ? ' data-ole-fallback="true"' : "", c = t.placeholderType ? ` data-placeholder="${Xt.escapeXml(t.placeholderType)}"` : "", i = t.fallback ? ' data-fallback="true"' : "";
  return `${a}${n}${e}${s}${r}${l}${m}${c}${i}`;
}
const _r = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };
function Cr(t) {
  const a = String(t).match(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!a) return null;
  let n = 1 / 0, e = 1 / 0, s = -1 / 0, r = -1 / 0;
  const l = (d, y) => {
    !Number.isFinite(d) || !Number.isFinite(y) || (d < n && (n = d), y < e && (e = y), d > s && (s = d), y > r && (r = y));
  };
  let m = 0, c = 0, i = 0, f = 0, o = null;
  const x = [];
  for (const d of a) {
    if (/^[A-Za-z]$/.test(d)) {
      o = d, x.length = 0, (o === "Z" || o === "z") && (m = i, c = f);
      continue;
    }
    if (!o) continue;
    x.push(Number(d));
    const y = o.toUpperCase(), u = _r[y];
    if (u === void 0 || x.length < u) continue;
    const p = x.splice(0, u), w = o !== y, A = (M) => w ? m + M : M, b = (M) => w ? c + M : M;
    if (y === "M") {
      const M = A(p[0]), v = b(p[1]);
      l(M, v), m = M, c = v, i = M, f = v, o = w ? "l" : "L";
    } else if (y === "L" || y === "T") {
      const M = A(p[0]), v = b(p[1]);
      l(M, v), m = M, c = v;
    } else if (y === "H")
      m = A(p[0]), l(m, c);
    else if (y === "V")
      c = b(p[0]), l(m, c);
    else if (y === "C" || y === "S" || y === "Q") {
      for (let M = 0; M < u; M += 2) l(A(p[M]), b(p[M + 1]));
      m = A(p[u - 2]), c = b(p[u - 1]);
    } else if (y === "A") {
      const M = Math.abs(p[0]), v = Math.abs(p[1]), N = A(p[5]), S = b(p[6]);
      l(m - M, c - v), l(m + M, c + v), l(N - M, S - v), l(N + M, S + v), m = N, c = S;
    }
  }
  return Number.isFinite(n) ? { x0: n, y0: e, x1: s, y1: r } : null;
}
function Sr(t, a) {
  const { x: n, y: e, width: s, height: r } = a, l = { x0: n, y0: e, x1: n + s, y1: e + r }, m = (f, o = 0, x = 0) => {
    f && (f.x0 + o < l.x0 && (l.x0 = f.x0 + o), f.y0 + x < l.y0 && (l.y0 = f.y0 + x), f.x1 + o > l.x1 && (l.x1 = f.x1 + o), f.y1 + x > l.y1 && (l.y1 = f.y1 + x));
  }, c = (f, o) => {
    const x = new RegExp(`\\b${o}="(-?[\\d.eE+-]+)"`).exec(f);
    return x ? Number(x[1]) : null;
  }, i = String(t);
  for (const f of i.matchAll(/<path\b([^>]*)>/g)) {
    const o = f[1], x = /\bd="([^"]*)"/.exec(o);
    if (!x) continue;
    const d = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec(o);
    m(
      Cr(x[1]),
      d ? Number(d[1]) : 0,
      d ? Number(d[2]) : 0
    );
  }
  for (const f of i.matchAll(/<ellipse\b([^>]*)>/g)) {
    const o = f[1], x = c(o, "cx"), d = c(o, "cy"), y = c(o, "rx"), u = c(o, "ry");
    [x, d, y, u].some((p) => p === null) || m({ x0: x - y, y0: d - u, x1: x + y, y1: d + u });
  }
  for (const f of i.matchAll(/<line\b([^>]*)>/g)) {
    const o = f[1], x = [c(o, "x1"), c(o, "x2")], d = [c(o, "y1"), c(o, "y2")];
    x.some((y) => y === null) || d.some((y) => y === null) || m({
      x0: Math.min(x[0], x[1]),
      x1: Math.max(x[0], x[1]),
      y0: Math.min(d[0], d[1]),
      y1: Math.max(d[0], d[1])
    });
  }
  for (const f of i.matchAll(/<rect\b([^>]*)>/g)) {
    const o = f[1], x = c(o, "x"), d = c(o, "y"), y = c(o, "width"), u = c(o, "height");
    [x, d, y, u].some((p) => p === null) || m({ x0: x, y0: d, x1: x + y, y1: d + u });
  }
  return l;
}
const Fr = /* @__PURE__ */ new Set(["rect", "ellipse", "line"]);
function Er(t, a) {
  var w;
  const n = Ht(t), e = Xt.escapeXml(t.fill || "none"), s = Cn(t.line), { x: r, y: l, width: m, height: c } = t;
  let i = "";
  const f = t.customGeometry ? Ue(t.customGeometry, m, c, {}) : null, o = t.customGeometry ? f ? { fill: f, stroke: f } : null : Fr.has(t.preset) ? null : m0(t.preset, m, c, t.adjustments);
  if (o && (o.fill || o.stroke)) {
    const A = `translate(${r} ${l})`;
    o.fill ? o.fill === o.stroke ? i = `<path d="${o.fill}" transform="${A}" fill="${e}" ${s}/>` : i = `<path d="${o.fill}" transform="${A}" fill="${e}" ${s}/><path d="${o.stroke}" transform="${A}" fill="none" ${s}/>` : i = `<path d="${o.stroke}" transform="${A}" fill="none" ${s}/>`;
  } else if (t.preset === "ellipse")
    i = `<ellipse cx="${r + m / 2}" cy="${l + c / 2}" rx="${m / 2}" ry="${c / 2}" fill="${e}" ${s}/>`;
  else if (t.preset === "triangle")
    i = `<path d="M ${r + m / 2} ${l} L ${r} ${l + c} L ${r + m} ${l + c} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "rtTriangle")
    i = `<path d="M ${r} ${l} L ${r + m} ${l + c} L ${r} ${l + c} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "diamond")
    i = `<path d="M ${r + m / 2} ${l} L ${r + m} ${l + c / 2} L ${r + m / 2} ${l + c} L ${r} ${l + c / 2} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "parallelogram" || t.preset === "flowChartInputOutput")
    i = `<path d="${rr(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "line")
    i = `<line x1="${r}" y1="${l}" x2="${r + m}" y2="${l + c}" ${s}/>`;
  else if (t.preset === "homePlate" || t.preset === "pentagon")
    i = `<path d="${lr(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "chevron")
    i = `<path d="${mr(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "wedgeRoundRectCallout" || t.preset === "wedgeRectCallout")
    i = `<path d="${cr(r, l, m, c, t.adjustments)}" fill="${e}" ${s}/>`;
  else if (t.preset === "heart")
    i = `<path d="${ir(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "star5")
    i = `<path d="${or(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "bentUpArrow")
    i = `<path d="${fr(r, l, m, c)}" fill="${e}" ${s}/>`;
  else if (t.preset === "rightArrow") {
    const A = m / Math.max(1, c) > 5, b = A ? 0.38 : 0.25, M = 1 - b, v = A ? r + m - Math.min(m * 0.2, c * 1.25) : r + m * 0.62;
    i = `<path d="M ${r} ${l + c * b} H ${v} V ${l} L ${r + m} ${l + c / 2} L ${v} ${l + c} V ${l + c * M} H ${r} Z" fill="${e}" ${s}/>`;
  } else if (t.preset === "leftArrow")
    i = `<path d="M ${r + m} ${l + c * 0.25} H ${r + m * 0.38} V ${l} L ${r} ${l + c / 2} L ${r + m * 0.38} ${l + c} V ${l + c * 0.75} H ${r + m} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "downArrow")
    i = `<path d="M ${r + m * 0.25} ${l} H ${r + m * 0.75} V ${l + c * 0.62} H ${r + m} L ${r + m / 2} ${l + c} L ${r} ${l + c * 0.62} H ${r + m * 0.25} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "upArrow")
    i = `<path d="M ${r + m * 0.25} ${l + c} H ${r + m * 0.75} V ${l + c * 0.38} H ${r + m} L ${r + m / 2} ${l} L ${r} ${l + c * 0.38} H ${r + m * 0.25} Z" fill="${e}" ${s}/>`;
  else if (t.preset === "leftBrace")
    i = ie(r, l, m, c, "left", e, s);
  else if (t.preset === "rightBrace")
    i = ie(r, l, m, c, "right", e, s);
  else if (t.preset === "bentConnector2") {
    const A = _n(m, c);
    i = `<path d="${jn(r, l, m, c, 1, A)}" fill="${e}" ${s}/>`;
  } else if (t.preset === "bentConnector3") {
    const A = _n(m, c);
    i = `<path d="${jn(r, l, m, c, 2, A)}" fill="${e}" ${s}/>`;
  } else if (t.preset === "straightConnector1")
    i = `<line x1="${r}" y1="${l}" x2="${r + m}" y2="${l + c}" ${s}/>`;
  else if (t.preset === "cloud")
    i = oe(r, l, m, c, e, s, !1, t.adjustments);
  else if (t.preset === "cloudCallout")
    i = oe(r, l, m, c, e, s, !0, t.adjustments);
  else {
    const A = t.preset === "roundRect" ? Math.min(m, c) * 0.12 : 0;
    i = `<rect x="${r}" y="${l}" width="${m}" height="${c}" rx="${A}" fill="${e}" ${s}/>`;
  }
  const x = t.preset === "cloud" ? fe(t, !1) : t.preset === "cloudCallout" ? fe(t, !0) : t;
  let d = i;
  if (t.shadow) {
    const A = t.shadow, b = Sr(i, t), M = A.blur * 3, v = (((w = t.line) == null ? void 0 : w.width) || 0) + 2, N = Math.min(b.x0, b.x0 + A.dx) - M - v, S = Math.min(b.y0, b.y0 + A.dy) - M - v, B = Math.max(b.x1, b.x1 + A.dx) + M + v, F = Math.max(b.y1, b.y1 + A.dy) + M + v;
    d = `<g filter="url(#${Rr(a, A, {
      x: N,
      y: S,
      width: B - N,
      height: F - S
    })})">${i}</g>`;
  }
  const y = Xt.renderText(x, a), u = sr(t), p = u && y ? `<g${u}>${y}</g>` : y;
  return `<g${Ut(t)}${n}>${d}${p}</g>`;
}
const pe = ["info", "warn", "error"], Ir = 2e3;
function Dr(t = {}) {
  const a = Number.isFinite(t.maxEvents) && t.maxEvents > 0 ? Math.floor(t.maxEvents) : Ir, n = [];
  let e = 0;
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  function l(f) {
    if (!f || typeof f != "object")
      throw new Error("diagnostics.add(entry): entry 必须是对象");
    const { code: o, severity: x = "info", message: d = "", strategy: y = "", scope: u = null } = f;
    if (typeof o != "string" || !o.trim())
      throw new Error("diagnostics.add(entry): code 必须是非空字符串");
    if (!pe.includes(x))
      throw new Error(
        `diagnostics.add(entry): severity 必须是 ${pe.join(" / ")}，收到 ${JSON.stringify(x)}`
      );
    return { code: o, severity: x, message: d, strategy: y, scope: u };
  }
  function m(f) {
    const o = l(f);
    return s.set(o.code, (s.get(o.code) || 0) + 1), r.set(o.severity, (r.get(o.severity) || 0) + 1), n.length >= a ? (e += 1, !1) : (n.push(o), !0);
  }
  function c() {
    return n.map((f) => ({ ...f, scope: f.scope ? { ...f.scope } : null }));
  }
  function i() {
    return {
      total: Array.from(r.values()).reduce((o, x) => o + x, 0),
      kept: n.length,
      truncated: e,
      bySeverity: Object.fromEntries(r),
      byCode: Object.fromEntries(s)
    };
  }
  return { add: m, list: c, summary: i, maxEvents: a };
}
const Tr = 8 * 1024 * 1024;
function Br(t, a, n = {}) {
  const e = Number.isFinite(n.maxBytes) && n.maxBytes >= 0 ? n.maxBytes : Tr, s = /* @__PURE__ */ new Map();
  let r = 0;
  const l = { hits: 0, misses: 0, evictions: 0, parses: 0, transientReleases: 0 };
  let m = !1;
  function c() {
    if (m)
      throw new Error("PartCache 已 dispose：释放后不可再读（请检查文档生命周期）");
  }
  function i(p, w) {
    s.get(p) === w && (s.delete(p), s.set(p, w));
  }
  function f() {
    if (!(r <= e))
      for (const [p, w] of s) {
        if (r <= e) break;
        w.settled && (s.delete(p), r -= w.bytes, l.evictions += 1);
      }
  }
  function o(p, w = !0) {
    c();
    const A = t.file(p);
    return A ? A.async("string") : w ? Promise.reject(new Error(`PPTX 缺少必要文件：${p}`)) : Promise.resolve(null);
  }
  function x(p, w) {
    w.settled && s.get(p) === w && (s.delete(p), r -= w.bytes, l.transientReleases += 1);
  }
  function d(p, w = !0, A = {}) {
    c();
    const b = !!(A && A.transient), M = s.get(p);
    if (M)
      return l.hits += 1, M.settled && (b ? x(p, M) : i(p, M)), M.promise;
    l.misses += 1;
    const v = { promise: null, settled: !1, bytes: 0 };
    return v.promise = (async () => {
      const N = await o(p, w);
      if (!N) return null;
      const S = a(N);
      return l.parses += 1, v.bytes = N.length, r += v.bytes, v.settled = !0, b ? (x(p, v), S) : (i(p, v), f(), S);
    })(), s.set(p, v), v.promise;
  }
  function y() {
    m = !0, s.clear(), r = 0;
  }
  function u() {
    return {
      entries: s.size,
      bytes: r,
      maxBytes: e,
      hits: l.hits,
      misses: l.misses,
      evictions: l.evictions,
      transientReleases: l.transientReleases,
      parses: l.parses,
      disposed: m
    };
  }
  return { zip: t, readText: o, readXmlPart: d, dispose: y, stats: u };
}
let as = 0;
function Ot(t) {
  return (t == null ? void 0 : t.reason) instanceof Error ? t.reason : new DOMException("The operation was aborted", "AbortError");
}
async function Pr(t, a = {}) {
  const { width: n, height: e, scale: s = 1, signal: r, decorate: l, plate: m, layers: c } = a;
  if (!Number.isFinite(n) || !Number.isFinite(e) || n <= 0 || e <= 0)
    throw new TypeError("prepareFrame 需要有效的 width/height");
  if (!m && !c && typeof t != "string")
    throw new TypeError("prepareFrame 需要 svgMarkup 或 plate");
  if (r != null && r.aborted) throw Ot(r);
  const i = Math.max(1, Math.round(n * s)), f = Math.max(1, Math.round(e * s)), o = document.createElement("canvas");
  o.width = i, o.height = f;
  const x = o.getContext("2d");
  if (Array.isArray(c)) {
    for (const y of c) {
      if (r != null && r.aborted) throw Ot(r);
      if (typeof (y == null ? void 0 : y.paint) == "function") {
        if (await y.paint(x, { width: i, height: f, scale: s }), r != null && r.aborted) throw Ot(r);
        continue;
      }
      if (y != null && y.canvas) {
        x.drawImage(y.canvas, 0, 0, i, f);
        continue;
      }
      if (typeof (y == null ? void 0 : y.markup) != "string")
        throw new TypeError("分层帧需要 markup / canvas / paint");
      const u = await ja(y.markup, r);
      x.drawImage(u, 0, 0, i, f);
    }
    if (typeof l == "function" && (r != null && r.aborted || (await l(x, { width: i, height: f, scale: s }), r != null && r.aborted)))
      throw Ot(r);
    return hn(o, i, f);
  }
  if (m) {
    if (x.drawImage(m, 0, 0, i, f), typeof l == "function" && (r != null && r.aborted || (await l(x, { width: i, height: f, scale: s }), r != null && r.aborted)))
      throw Ot(r);
    return hn(o, i, f);
  }
  const d = await ja(t, r);
  if (x.drawImage(d, 0, 0, i, f), typeof l == "function" && (r != null && r.aborted || (await l(x, { width: i, height: f, scale: s }), r != null && r.aborted)))
    throw Ot(r);
  return hn(o, i, f);
}
async function ja(t, a) {
  const n = URL.createObjectURL(new Blob([t], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const e = new Image();
    if (e.decoding = "async", await new Promise((s, r) => {
      const l = (c, i) => {
        a && a.removeEventListener("abort", m), c(i);
      }, m = () => l(r, Ot(a));
      e.onload = () => l(s), e.onerror = () => l(r, new Error("SVG 光栅化失败（解码或绘制错误）")), a && a.addEventListener("abort", m, { once: !0 }), e.src = n;
    }), a != null && a.aborted) throw Ot(a);
    return e;
  } finally {
    URL.revokeObjectURL(n);
  }
}
function hn(t, a, n) {
  const e = ++as;
  let s = !1;
  return {
    revision: e,
    source: t,
    width: a,
    height: n,
    release() {
      s || (s = !0, t.width = 0, t.height = 0);
    }
  };
}
function Dc() {
  return as;
}
function ns(t = {}) {
  const {
    baseUrl: a = typeof document < "u" ? document.baseURI : "",
    vendorDir: n = "vendor/",
    fontsDir: e = "fonts/"
  } = t;
  if (typeof a != "string" || a === "")
    throw new Error("createAssetResolver({ baseUrl }): baseUrl 必须是非空字符串（或运行于浏览器取 document.baseURI）");
  const s = new URL(n, a);
  return { baseUrl: a, vendorBase: s, font: (l) => new URL(`${e}${l}`, a).href };
}
const Nr = "http://www.w3.org/2000/svg";
let Sn = null, pn = null;
function Or(t) {
  if (!t || typeof t.font != "function" || !t.vendorBase)
    throw new Error("configureAssets(resolver): resolver 必须是 createAssetResolver() 的实例");
  Sn = t;
}
function ca() {
  if (Sn) return Sn;
  if (!pn) {
    if (typeof document > "u")
      throw new Error(
        "ppt-sdk：当前环境没有 document 且未 configureAssets() —— 资产 URL（vendor/字体/Worker）无从确定，请先注入 createAssetResolver({ baseUrl })"
      );
    pn = ns();
  }
  return pn;
}
function Tc() {
  return ca();
}
const Bc = {
  get baseUrl() {
    return ca().baseUrl;
  },
  get vendorBase() {
    return ca().vendorBase;
  },
  font(t) {
    return ca().font(t);
  }
};
c0({
  normalizeFontFamily: ia,
  measureOfficeGlyph: Dt,
  vendorBase: () => ca().vendorBase
});
const es = 914400, ss = 96, qr = { width: 1280, height: 720 }, La = {
  dk1: "#000000",
  lt1: "#ffffff",
  dk2: "#1f1f1f",
  lt2: "#eeeeee",
  tx1: "#000000",
  bg1: "#ffffff",
  tx2: "#1f1f1f",
  bg2: "#eeeeee",
  accent1: "#4472c4",
  accent2: "#ed7d31",
  accent3: "#a5a5a5",
  accent4: "#ffc000",
  accent5: "#5b9bd5",
  accent6: "#70ad47",
  hlink: "#0563c1",
  folHlink: "#954f72",
  fonts: {
    major: { latin: "Arial", eastAsian: "Songti SC", complex: "Arial" },
    minor: { latin: "Arial", eastAsian: "PingFang SC", complex: "Arial" }
  }
}, Zr = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  gray: "#808080",
  grey: "#808080",
  orange: "#ffa500",
  purple: "#800080"
};
D0({
  defaultTheme: La,
  attribute: G,
  childByName: st,
  descendantsByName: $t,
  firstDescendant: xt,
  escapeXml: kt,
  identityAttributes: Ut,
  measureStyledText: Cs,
  normalizeFontFamily: ia,
  parseFill: Da,
  transformAttribute: Ht
});
hr({
  attribute: G,
  colorFromContainer: Tt,
  descendantsByName: $t,
  escapeXml: kt,
  firstDescendant: xt
});
nr({ escapeXml: kt });
jr({
  escapeXml: kt,
  renderText: km
});
function vt(t) {
  return Number(t || 0) / es * ss;
}
function Jt(t) {
  return Number(t || 0) * ss / 72;
}
let on = null;
function zr(t) {
  if (typeof t != "function")
    throw new Error("configureXmlParser(parse): parse 必须是 (xmlText) => Document 函数");
  on = t;
}
function Pc() {
  on = null;
}
function rs(t) {
  if (typeof DOMParser > "u")
    throw new Error(
      "ppt-sdk：当前环境没有 DOMParser（Worker / Node），无法解析 OOXML —— 请调用 configureXmlParser() 注入 XML 解析端口（如 @xmldom/xmldom 的 new DOMParser().parseFromString）"
    );
  const a = new DOMParser().parseFromString(t, "application/xml"), n = a.querySelector("parsererror");
  if (n)
    throw new Error(`XML 解析失败：${n.textContent.slice(0, 120)}`);
  return a;
}
function Hr(t) {
  return (on || rs)(t);
}
function jt(t) {
  return t ? Array.from(t.children || []) : [];
}
function Qt(t, a) {
  return jt(t).filter((n) => n.localName === a);
}
function st(t, a) {
  return jt(t).find((n) => n.localName === a) || null;
}
function $t(t, a) {
  return t ? Array.from(t.getElementsByTagNameNS("*", a)) : [];
}
function xt(t, a) {
  return $t(t, a)[0] || null;
}
function G(t, a, n = null) {
  if (!t) return n;
  const e = t.getAttribute(a);
  if (e !== null) return e;
  const s = Array.from(t.attributes || []).find(
    (r) => r.localName === a || r.name === a
  );
  return s ? s.value : n;
}
function _t(t, a = !1) {
  return t == null ? a : t === "1" || t === "true" || t === "on";
}
function Pt(t, a, n = null) {
  if (!t) return n;
  const e = Array.from(t.attributes || []).find(
    (s) => s.localName === a && (s.prefix === "r" || s.name.startsWith("r:"))
  );
  return e ? e.value : n;
}
function ue(t) {
  const a = String(t).split(/[?#]/, 1)[0];
  let n = 0;
  for (const e of a.split("/"))
    e === ".." && (n += 1);
  return n;
}
function Ur(t, a, n) {
  if (!a) return null;
  if (a.startsWith("/")) return a.slice(1);
  const e = t.split("/").length - 1;
  if (ue(a) > e)
    return n.diagnostics.add({
      code: "rels.target-escape",
      severity: "warn",
      scope: { part: t },
      message: `关系 Target 逃出包根（${ue(a)} 个 .. 超过 ${e} 层）：${a}`
    }), null;
  if (/%(?![0-9a-fA-F]{2})/.test(a))
    return n.diagnostics.add({
      code: "rels.target-invalid-uri",
      severity: "warn",
      scope: { part: t },
      message: `关系 Target 含非法百分号编码：${a}`
    }), null;
  const s = new URL(t, "https://pptx.local/");
  return new URL(a, s).pathname.slice(1);
}
function Ka(t) {
  const a = t.split("/"), n = a.pop();
  return `${a.join("/")}/_rels/${n}.rels`;
}
function Qa(t, a, n) {
  const e = /* @__PURE__ */ new Map();
  for (const s of $t(t, "Relationship")) {
    const r = G(s, "Id"), l = G(s, "Target"), m = G(s, "TargetMode");
    if (r == null || r === "") {
      n.diagnostics.add({
        code: "rels.missing-id",
        severity: "warn",
        scope: { part: a },
        message: `关系缺 Id（Target=${l || "空"}）`
      });
      continue;
    }
    e.has(r) && n.diagnostics.add({
      code: "rels.duplicate-id",
      severity: "warn",
      scope: { part: a, element: r },
      message: `关系 Id 重复（${r}），后者覆盖前者（Target=${l}）`
    }), e.set(r, {
      id: r,
      type: G(s, "Type", ""),
      target: l,
      external: m === "External",
      path: m === "External" ? l : Ur(a, l, n)
    });
  }
  return e;
}
function ls(t, a) {
  if (!t) return null;
  const n = t.localName;
  return n === "srgbClr" ? `#${G(t, "val", "000000")}` : n === "schemeClr" ? a[G(t, "val")] || null : n === "sysClr" ? `#${G(t, "lastClr", G(t, "val", "000000"))}` : n === "prstClr" && Zr[G(t, "val")] || null;
}
function Tt(t, a) {
  if (!t) return null;
  const n = ["srgbClr", "schemeClr", "sysClr", "prstClr"];
  for (const e of n) {
    const s = xt(t, e), r = fa(s, a);
    if (r) return r;
  }
  return null;
}
const Wr = 16;
function ge(t) {
  if (typeof t != "string") return null;
  const a = /^#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/.exec(t.trim());
  if (!a) return null;
  const n = parseInt(a[1], 16);
  return {
    r: n >> 16 & 255,
    g: n >> 8 & 255,
    b: n & 255,
    alpha: a[2] == null ? null : parseInt(a[2], 16)
  };
}
function ms(t, a) {
  if (!t) return null;
  const n = st(t, "clrChange");
  if (!n) return null;
  const e = st(n, "clrFrom"), s = st(n, "clrTo");
  if (!e || !s) return null;
  const r = ge(Tt(e, a)), l = ge(Tt(s, a));
  if (!r || !l) return null;
  let m = l.alpha;
  if (m == null) {
    const c = Number(G(xt(s, "alpha"), "val", "100000"));
    m = Number.isFinite(c) ? Math.round(c / 1e5 * 255) : 255;
  }
  return {
    from: { r: r.r, g: r.g, b: r.b },
    to: { r: l.r, g: l.g, b: l.b, a: Math.max(0, Math.min(255, m)) },
    // 逐通道匹配容差。**必须实测反推**（见 calib/r64-clrchange/REPORT.md），
    // 不能凭感觉定：JPEG 有损压缩让「白底」并非全是精确 FFFFFF。
    tolerance: Wr
  };
}
function we(t, a) {
  if (!t) return null;
  for (const n of jt(t)) {
    const e = n.localName;
    if (e === "solidFill" || e === "gradFill" || e === "pattFill" || e === "blipFill" || e === "grpFill") {
      const s = Tt(n, a);
      if (s) return s;
    }
  }
  return null;
}
async function cs(t, a = null) {
  const n = t.zip, e = a && n.file(a) ? a : n.file("ppt/theme/theme1.xml") ? "ppt/theme/theme1.xml" : Object.keys(n.files).find((x) => /^ppt\/theme\/theme\d+\.xml$/.test(x));
  if (!e) return { ...La, fillStyles: [], lineStyles: [] };
  const s = await t.readXmlPart(e), r = xt(s, "clrScheme"), l = { ...La };
  for (const x of jt(r)) {
    const d = jt(x)[0], y = ls(d, l);
    y && (l[x.localName] = y);
  }
  l.bg1 = l.lt1, l.tx1 = l.dk1, l.bg2 = l.lt2, l.tx2 = l.dk2;
  const m = xt(s, "fontScheme"), c = (x, d) => {
    if (!x) return { ...d };
    const y = (u) => Qt(x, "font").find((p) => G(p, "script") === u);
    return {
      latin: G(st(x, "latin"), "typeface", d.latin),
      eastAsian: G(st(x, "ea"), "typeface", "") || G(y("Hans"), "typeface", d.eastAsian),
      complex: G(st(x, "cs"), "typeface", d.complex)
    };
  };
  l.fonts = {
    major: c(st(m, "majorFont"), La.fonts.major),
    minor: c(st(m, "minorFont"), La.fonts.minor)
  };
  const i = xt(s, "fillStyleLst"), f = xt(s, "lnStyleLst"), o = xt(s, "effectStyleLst");
  return l.fillStyles = jt(i), l.lineStyles = Qt(f, "ln"), l.effectStyles = Qt(o, "effectStyle"), l;
}
function Gr(t) {
  const a = xt(t, "sldSz");
  return a ? {
    width: vt(G(a, "cx")),
    height: vt(G(a, "cy"))
  } : qr;
}
function _a(t) {
  const a = (t == null ? void 0 : t.localName) === "xfrm" ? t : st(t, "xfrm") || xt(t, "xfrm");
  if (!a) return null;
  const n = st(a, "off"), e = st(a, "ext");
  return !n || !e ? null : {
    x: vt(G(n, "x")),
    y: vt(G(n, "y")),
    width: vt(G(e, "cx")),
    height: vt(G(e, "cy")),
    rotation: Number(G(a, "rot", 0)) / 6e4,
    flipH: _t(G(a, "flipH")),
    flipV: _t(G(a, "flipV"))
  };
}
function Da(t, a, n, e, s) {
  var x;
  if (!t || st(t, "noFill")) return "none";
  const r = st(t, "solidFill");
  if (r) return Tt(r, n) || "none";
  const l = st(t, "gradFill");
  if (l) {
    const d = xe(s, l, n, e);
    return d ? `url(#${d})` : "none";
  }
  const m = st(t, "pattFill");
  if (m) {
    const d = s ? ye(s, m, n) : null;
    return d ? `url(#${d})` : "none";
  }
  const c = a ? xt(a, "fillRef") : null;
  if (!c) return "none";
  const i = Tt(c, n), f = Number(G(c, "idx", 0)), o = f > 0 ? (x = n.fillStyles) == null ? void 0 : x[f - 1] : null;
  if (o) {
    const d = { ...n, phClr: i || n.accent1 };
    if (o.localName === "gradFill") {
      const y = xe(s, o, d, e);
      return y ? `url(#${y})` : "none";
    }
    if (o.localName === "pattFill") {
      const y = s ? ye(s, o, d) : null;
      return y ? `url(#${y})` : "none";
    }
    return Tt(o, d) || i || "none";
  }
  return i || "none";
}
const Xr = {
  dash: [4, 3],
  dashDot: [4, 3, 1, 3],
  dot: [1, 3],
  lgDash: [8, 3],
  lgDashDot: [8, 3, 1, 3],
  lgDashDotDot: [8, 3, 1, 3, 1, 3],
  sysDash: [3, 1],
  sysDashDot: [3, 1, 1, 1],
  sysDashDotDot: [3, 1, 1, 1, 1, 1],
  sysDot: [1, 1]
};
function Vr(t, a) {
  const n = Xr[t];
  return n ? n.map((e) => (e * a).toFixed(2)).join(" ") : null;
}
function is(t, a, n) {
  var b;
  const e = t ? st(t, "ln") : null;
  if (e && st(e, "noFill"))
    return { color: "none", width: 0, dash: null, headEnd: null, tailEnd: null };
  const s = a ? xt(a, "lnRef") : null, r = Tt(s, n), l = Number(G(s, "idx", 0)), m = l > 0 ? (b = n.lineStyles) == null ? void 0 : b[l - 1] : null, c = { ...n, phClr: r || n.tx1 }, i = Tt(e, n) || Tt(m, c) || r;
  if (!i)
    return { color: "none", width: 0, dash: null, headEnd: null, tailEnd: null };
  const f = e || m, o = Math.max(0.7, vt(G(e, "w", G(m, "w", 9525)))), x = xt(f, "prstDash"), d = G(x, "val", "solid"), y = Vr(d, o), u = xt(e, "headEnd"), p = xt(e, "tailEnd"), w = G(u, "type", "none"), A = G(p, "type", "none");
  return {
    color: i,
    width: o,
    dash: y,
    headEnd: w !== "none" ? { type: w, w: G(u, "w", "med"), len: G(u, "len", "med") } : null,
    tailEnd: A !== "none" ? { type: A, w: G(p, "w", "med"), len: G(p, "len", "med") } : null
  };
}
const Yr = 1 / 3;
function Ae(t, a) {
  const n = xt(t, "outerShdw");
  if (!n) return null;
  const e = vt(G(n, "dist", 0)), s = vt(G(n, "blurRad", 0)), r = Number(G(n, "dir", 0)) / 6e4 * (Math.PI / 180), l = ["srgbClr", "schemeClr", "sysClr", "prstClr"].map((f) => xt(n, f)).find(Boolean), m = fa(l, a) || "#000000", i = /^#[0-9a-f]{8}$/i.test(m) ? parseInt(m.slice(7, 9), 16) / 255 : 1;
  return i <= 0 ? null : {
    dx: e * Math.cos(r),
    dy: e * Math.sin(r),
    blur: s * Yr,
    color: m.slice(0, 7),
    alpha: i
    // `sx`/`sy`/`kx`/`ky`（缩放/斜切阴影）语料里实测只有 sx=sy=100000、kx=ky=0
    // 这类恒等值，未实现；真遇到缩放/斜切阴影会退化成纯位移近似。
  };
}
function Kr(t, a, n) {
  var m;
  const e = t ? st(t, "effectLst") : null;
  if (e) return Ae(e, n);
  const s = a ? xt(a, "effectRef") : null;
  if (!s) return null;
  const r = Number(G(s, "idx", 0));
  if (!(r > 0)) return null;
  const l = (m = n.effectStyles) == null ? void 0 : m[r - 1];
  return l ? Ae(l, n) : null;
}
function Qr(t, a) {
  if (!t) return null;
  const n = [["L", "left"], ["R", "right"], ["T", "top"], ["B", "bottom"]], e = {};
  let s = !1;
  for (const [r, l] of n) {
    const m = st(t, `ln${r}`);
    if (!m) {
      e[l] = null;
      continue;
    }
    const c = Tt(m, a) || "#000000", i = Math.max(0.5, vt(G(m, "w", 9525)));
    e[l] = { color: c, width: i }, s = !0;
  }
  return s ? e : null;
}
function Jr(t) {
  return t ? ["serif", "sans-serif", "cursive", "fantasy", "monospace", "system-ui"].includes(t) ? t : `"${String(t).replaceAll('"', '\\"')}"` : null;
}
function un(t, a, n) {
  var r, l;
  const e = String(t || "").toLowerCase(), s = e.startsWith("+mj-") ? (r = a.fonts) == null ? void 0 : r.major : (l = a.fonts) == null ? void 0 : l.minor;
  return !s || !e.startsWith("+m") ? t : e.endsWith("-ea") ? s.eastAsian : e.endsWith("-cs") ? s.complex : s[n] || s.latin;
}
const os = ["黑体", "simhei", "heitisc", "stheitilight", "stheitimedium"];
function za(t) {
  return !!t && os.includes(String(t).replaceAll(" ", "").toLowerCase());
}
function tl(t) {
  const a = Number(t) / 100, n = Math.round(a / 224 / 0.125) * 0.125;
  return Jt(n);
}
function Fn(t) {
  if (!t) return !1;
  const a = String(t).replaceAll(" ", "").toLowerCase();
  return a.startsWith("阿里巴巴普惠体") || a.startsWith("alibabapuhuiti");
}
function al(t, a = !1, n = !1) {
  if (!t) return { primary: [], generic: [] };
  const e = [], s = [], r = t.replaceAll(" ", "").toLowerCase();
  return r === "microsoftyahei" || r === "微软雅黑" ? (e.push("Microsoft YaHei"), s.push("PingFang SC", "Hiragino Sans GB", "Arial"), { primary: e, generic: s }) : r === "华文行楷" || r === "stxingkai" ? (e.push("华文行楷", "STXingkai", "KaiTi", "STKaiti", "Kaiti SC"), s.push("Songti SC", "STSong", "serif"), { primary: e, generic: s }) : ["宋体", "simsun", "stsong", "songtisc"].includes(r) ? (e.push(t, "SimSun", "Songti SC", "STSong"), s.push("serif"), { primary: e, generic: s }) : os.includes(r) ? (e.push(t, "SimHei", ma, "Heiti SC", "STHeiti"), s.push("PingFang SC", "Arial"), { primary: e, generic: s }) : ["仿宋", "fangsong", "stfangsong"].includes(r) ? (e.push(t, "FangSong", "STFangsong", "Songti SC", "STSong"), s.push("serif"), { primary: e, generic: s }) : ["楷体", "kaiti", "stkaiti", "kaitisc"].includes(r) ? (e.push(t, "KaiTi", "STKaiti", "Kaiti SC", "Songti SC"), s.push("serif"), { primary: e, generic: s }) : Fn(t) ? (e.push(t, "Alibaba PuHuiTi"), e.push(n ? fs : "Calibri"), s.push("PingFang SC", "Hiragino Sans GB", "Arial"), { primary: e, generic: s }) : r === "腾讯体w7" || r === "tencentsansw7" ? (e.push("腾讯体 W7", "TencentSans W7", "腾讯体"), s.push("PingFang SC", "Arial"), { primary: e, generic: s }) : r === "腾讯体w3" || r === "tencentsansw3" ? (e.push("TencentSans W3", "腾讯体 W3", "TencentSans W7", "腾讯体 W7"), s.push("PingFang SC", "Arial"), { primary: e, generic: s }) : r === "方正少儿简体" ? (e.push("Microsoft YaHei"), s.push("PingFang SC", "Hiragino Sans GB", "Arial"), { primary: e, generic: s }) : (e.push(t), s.push("PingFang SC", "Hiragino Sans GB", "Arial"), { primary: e, generic: s });
}
const nl = /* @__PURE__ */ new Set(["方正少儿简体"]);
function be(t) {
  return !!t && nl.has(String(t).replaceAll(" ", "").toLowerCase());
}
const fs = "Microsoft YaHei", el = ia(["Calibri"]), sl = /[\u201C\u201D]/, rl = /[\u2460-\u24FF]/, ve = /[\u2160-\u217F]/, ds = /(^|,\s*)"?Times New Roman"?(\s*,|$)/;
function ll(t) {
  const a = String(t || "");
  return !a || !ds.test(a) || /(^|,\s*)"Times"(\s*,|$)/.test(a) ? a : a.replace(
    /("?Times New Roman"?)(\s*,)?/,
    (n, e, s) => `${e}, "Times"${s || ""}`
  );
}
function ia(t, a = !1, n = null) {
  const e = !!(n && n.sameDeclaredFace), s = [], r = [], l = (c, i) => {
    i && !c.includes(i) && c.push(i);
  };
  for (const c of Array.isArray(t) ? t : [t]) {
    const i = al(c, a, e);
    for (const f of i.primary) l(s, f);
    for (const f of i.generic) l(r, f);
  }
  const m = [...s];
  l(m, fs);
  for (const c of r) l(m, c);
  return m.length || m.push("Arial"), m.map(Jr).join(", ");
}
const ml = [
  { weight: "400", name: "NotoSansMonoCJKsc-ASCII.woff2" },
  { weight: "700", name: "NotoSansMonoCJKsc-Bold-ASCII.woff2" }
], ma = "Noto Sans Mono CJK SC";
let Ja = null;
function xs() {
  if (typeof document > "u" || Ja) return;
  const t = document.fonts;
  if (typeof FontFace != "function" || !t)
    throw new Error(
      `ppt-sdk：当前环境没有 CSS Font Loading API（FontFace / document.fonts），SimHei/黑体 的半宽 ASCII 回退字体（${ma}）无法注册 —— 数字上的绝对定位高亮框会与字形错位。补法：① 用支持该 API 的浏览器；② 或在你自己的样式表里声明 @font-face { font-family: "${ma}"; src: url("<你的 fonts/ 路径>/NotoSansMonoCJKsc-ASCII.woff2") format("woff2"); } （400/700 两个字重）`
    );
  Ja = ml.map(({ weight: a, name: n }) => {
    const e = ca().font(n), s = new FontFace(
      ma,
      `local("${ma}"), url("${e}") format("woff2")`,
      { weight: a }
    );
    return document.fonts.add(s), { family: ma, weight: a, url: e, face: s };
  });
}
function Nc() {
  return Ja ? Ja.map(({ family: t, weight: a, url: n, face: e }) => ({
    family: t,
    weight: a,
    url: n,
    status: e.status
  })) : null;
}
function Ta(t) {
  return (Array.isArray(t) ? t : [t]).filter(Boolean);
}
function Rt(t, a, n, e = null) {
  const s = G(t, n, null);
  if (s !== null) return s;
  for (const r of Ta(a)) {
    const l = G(r, n, null);
    if (l !== null) return l;
  }
  return e;
}
function $a(t, a, n) {
  return xt(t, n) || Ta(a).map((e) => xt(e, n)).find(Boolean) || null;
}
const cl = {
  wingdings: {
    l: "●",
    // U+25CF BLACK CIRCLE
    m: "❖",
    // U+2756 BLACK DIAMOND MINUS WHITE X
    n: "▪",
    // U+25AA BLACK SMALL SQUARE
    o: "▫",
    // U+25AB WHITE SMALL SQUARE
    p: "■",
    // U+25A0 BLACK SQUARE
    q: "❑",
    // U+2751 LOWER RIGHT SHADOWED WHITE SQUARE
    r: "❒",
    // U+2752 UPPER RIGHT SHADOWED WHITE SQUARE
    u: "◆",
    // U+25C6 BLACK DIAMOND
    Ø: "❍"
    // U+274D SHADOWED WHITE CIRCLE
  },
  symbol: { "·": "•" }
  // U+2022 BULLET
};
function il(t, a) {
  if (a == null) return null;
  const n = cl[String(t || "").trim().toLowerCase()];
  return n && n[a] || null;
}
const ol = 2 / 3, fl = 6 / 7;
function oa(t, a, n, e = null, s = null) {
  const r = Ta(a), l = xt(t, "ea"), m = xt(t, "latin"), c = $a(null, r, "ea"), i = $a(null, r, "latin"), f = Number(Rt(t, r, "sz", 1800)), o = Rt(t, r, "kern", null), x = o === null ? null : Number(o), d = x !== null && (x === 0 || f < x), y = xt(t, "hlinkClick"), u = Pt(y, "id"), p = u && s ? s.get(u) : null, w = !!y, A = G(
    t,
    "u",
    Rt(null, r, "u", w ? "sng" : "none")
  ), b = un(
    G(m, "typeface") || G(i, "typeface") || "+mn-lt",
    n,
    "latin"
  ), M = un(
    G(l, "typeface") || G(c, "typeface") || "+mn-ea",
    n,
    "eastAsian"
  ), N = String(Rt(t, r, "hint", "") || "").toLowerCase() === "ea", S = !!b && !!M && b.replaceAll(" ", "").toLowerCase() === M.replaceAll(" ", "").toLowerCase(), B = String(
    Rt(t, r, "lang", "") || ""
  ), F = /^zh/i.test(B) && !S && Fn(M), L = /^zh/i.test(B) && !Fn(M), j = un("+mn-lt", n, "latin"), g = _t(Rt(t, r, "b", "0")) || be(b) || be(M), P = st(t, "ln");
  let I = null;
  if (P && !st(P, "noFill")) {
    const Q = Tt(P, n), J = G(P, "w", null);
    if (Q && J != null) {
      const dt = Number(J) / 12700;
      I = { width: Jt(Math.round(dt * 2) / 2), color: Q };
    }
  }
  const E = st(st(t, "effectLst"), "reflection");
  let Z = null;
  if (E) {
    const Q = G(E, "blurRad", null), J = G(E, "stA", null), dt = G(E, "endA", null), wt = G(E, "endPos", null);
    Q != null && J != null && dt != null && wt != null && (Z = {
      blurPx: Jt(Number(Q) / 12700) / 3,
      startAlpha: Number(J) / 1e5,
      endAlpha: Number(dt) / 1e5,
      lengthEm: Number(wt) / 1e5
    });
  }
  const T = Number(Rt(t, r, "baseline", "0")), q = f / 100, D = T !== 0 && Number.isFinite(T), C = D ? -(T / 1e5) * q * fl : 0, tt = D ? Math.max(1, Math.round(q * ol)) : q;
  return {
    fontSize: Jt(tt),
    // 基线偏移（px，正 = 下移）。非 0 时渲染侧给该 <tspan> 写**绝对 y**，
    // 见 renderTextSegment 的 yOverride 注释（不能靠 dy —— dy 会累积到后续 tspan）。
    baselineShift: Jt(C),
    // 见上方 `kern` 注释：true ⇒ 渲染侧输出 `style="font-kerning:none"`，
    // 与度量侧（逐字形 advance 累加，本来就没有 kerning）对齐。
    kerningDisabled: d,
    // R36：zh-CN + 异名 + ea 缺失时弯引号用 Calibri 链（见上方 R36 注记）。
    // 消费点在 wrapStyledRuns 的 units 装配处：引号字符克隆 style 换 fontFamily。
    quoteFontFamily: F ? el : null,
    // R46：带圈字符用 ea 打头的链（判据见 ENCLOSED_SLOT_CHARS 处注记）。
    enclosedFontFamily: L ? ia([M, b, j], g, {
      sameDeclaredFace: S
    }) : null,
    // 同名字族时具体怎么排由 normalizedFontNames 的阿里巴巴普惠体分支负责（把 EA 替换
    // 字体提前进 primary），这里**不改变候选顺序** —— 顺序改动会波及所有同名字族。
    fontFamily: ia(
      N ? [M, b, j] : [b, j, M],
      g,
      { sameDeclaredFace: S }
    ),
    // `u="sng"` 下划线的度量按 **ea 声明的字体**取，而不是按字形最终落在哪一侧
    // （探针实测：latin=TNR + ea=微软雅黑 的纯 ASCII 空格 run 用的是微软雅黑度量）。
    // 所以这里单独存一条以 ea 侧打头的链给 underlineMetricsFor 用。
    underlineFamily: ia([M || b], g, {
      sameDeclaredFace: S
    }),
    // spc 与 sz 同属「1/100 pt」单位（ST_TextPoint，100 = 1pt），不是 1/1000。
    // 之前 /1000 会把字符间距缩到 1/10，spc=300（3pt）只渲成 0.3pt。
    letterSpacing: Jt(Number(Rt(t, r, "spc", 0)) / 100) + // 见 simheiAdvanceExtraPx：SimHei 族每字符 advance 比标称 em 宽 1/224 em，量化 1/8pt。
    // ⭐⭐ #116 / R60：门控**只有一条腿 —— run 生效 bold**。
    //   第三十四轮曾在此之上加一层「所属文本框(txBody)含汉字」，理由是「§6.25 实测
    //   文本框无汉字 → 无加值的 104 行」。**那条腿已被 Office 神谕证伪**：
    //   real-1 s7 同一形状 `＝（125×8）×（4×25）     ` 内，PDF span 按 size 逐字符分裂，
    //   与 XML 的 run `b` **逐字符一一对应** —— `＝（`/`125`/`）`（b 无）⇒ size 28.0000
    //   = 无加值；`×`/`8`/`（`/`4`（b=1）⇒ size 27.7241 = 有加值；`25`/`）`（b 无）⇒
    //   28.0000；结尾 5 个空格（b=1）⇒ 27.7241。全行 33 字符无一例外。
    //   另一条更直白的反例：real-1 s22 整形状 13 个 span 全为 27.7241/19.8029/47.5271
    //   (= 名义 × 0.99015)，而该形状 txBody **不含任何汉字**。
    //   ⇒ 「b≠1 就不加」（第三十四轮在 real-1 s12/s13 的观察）仍然成立，被保留；
    //     「txBody 无汉字就不加」不成立，删除。受影响面 = real-1 的 10 页（其余 5 册 0）。
    (g && (za(M) || za(b)) ? tl(f) : 0),
    bold: g,
    // ⭐ #117 / R61：run 是否为「**合成**粗体」—— 声明了 b="1"，但所属字族**没有独立
    // 粗体面**，只能由 PowerPoint 描边合成。与上面 SimHei advance 加值同源同门控。
    // 只认 SimHei 族：只有它本轮有受控探针（6 个字号）+ 语料组内差分（9 组）双重实测。
    // DengXian 有真 `Dengb.ttf`（Office PDF 字体名 DengXian-Bold、span size 不变），
    // 实测抬升 **0.000**，是这条规则的零效应对照；宋体/楷体/仿宋虽同样无独立粗体面，
    // 但**未实测**，按「不许外推」一律不套。
    syntheticBold: g && (za(M) || za(b)),
    outline: I,
    reflection: Z,
    italic: _t(Rt(t, r, "i", "0")),
    underline: A !== "none" || w,
    hyperlink: p != null && p.external ? p.target : null,
    color: (
      // ⭐ 第三十五轮（real-3 s20 / real-4 s43 / real-5 s53 三页逐像素实测）：
      // 带 hlinkClick 的 run，Office 渲染**主题 hlink 色**（0563C1），即使 run 自己
      // 带显式 solidFill（这些 run 全部声明了 EEECE1×lumMod25%，Office 仍渲蓝）。
      // 旧链序把 runFillColor 放在 theme.hlink 之前 ⇒ 这四页的链接被渲成灰黄
      // （Office 蓝像素 8~10 万 vs 我方 4~5 万）。故 hyperlink 时 theme.hlink 优先；
      // 主题未定义 hlink 时（theme.hlink = null）落到原有链序，行为不变。
      // run 自己的填充必须取直接子元素的 fill 节点（见 runFillColor 注释）；
      // fallback 链上的节点也是 rPr 类（defRPr），同样可能带 `a:ln`，同理处理。
      (w ? n.hlink : null) || we(t, n) || r.map((Q) => we(Q, n)).find(Boolean) || e || n.dk1
    )
  };
}
const tn = 1.2;
function an(t, a, n, e) {
  const s = dl(t, a, n), r = xt(s, "spcPts");
  if (r) return Jt(Number(G(r, "val", 0)) / 100);
  const l = xt(s, "spcPct");
  return l ? tn * e * Number(G(l, "val", 0)) / 1e5 : 0;
}
function dl(t, a, n) {
  return st(t, n) || Ta(a).map((e) => st(e, n)).find(Boolean) || null;
}
function ys(t, a = []) {
  const n = st(t, "lnSpc") || Ta(a).map((r) => st(r, "lnSpc")).find(Boolean), e = xt(n, "spcPct");
  if (e)
    return {
      type: "percent",
      value: Number(G(e, "val", 1e5)) / 1e5,
      explicit: !0
    };
  const s = xt(n, "spcPts");
  return s ? {
    type: "points",
    value: Jt(Number(G(s, "val", 0)) / 100),
    explicit: !0
  } : { type: "percent", value: 1, explicit: !1 };
}
function zn(t, a) {
  return (a == null ? void 0 : a.type) === "points" && a.value > 0 ? a.value : t * 1.2 * Math.max(0.1, (a == null ? void 0 : a.value) || 1);
}
function hs(t) {
  return (t == null ? void 0 : t.type) === "points" && t.value > 0 ? null : Math.max(0.1, (t == null ? void 0 : t.value) || 1);
}
const xl = [
  ["microsoft yahei", 1.05811, 0.26172],
  ["msyh", 1.05811, 0.26172],
  ["simhei", 0.85938, 0.14062],
  ["simsun", 0.85938, 0.14062],
  ["songti sc", 0.86, 0.14],
  // Comic Sans MS：usWinAscent 2257 / usWinDescent 597 @ upem 2048（本机字体实测）。
  // 缺它时整族落到 DEFAULT（雅黑 1.3198em），而真实行框是 1.3936em ⇒ 每行矮 5.6%，
  // 多行段落在 anchor=ctr / spAutoFit 的框里表现为"行挤 + 垂直位置偏"。
  ["comic sans ms", 1.10205, 0.2915],
  ["kaiti", 0.85938, 0.14062],
  // 楷体 KaiTi — same 256-upem block as SimHei/SimSun
  ["fangsong", 0.85938, 0.14062],
  // 仿宋 FangSong
  ["等线", 0.81006, 0.23193],
  // DengXian
  ["dengxian", 0.81006, 0.23193],
  ["华文行楷", 0.761, 0.289],
  // STXingkai
  ["stxingkai", 0.761, 0.289],
  ["华文隶书", 0.752, 0.259],
  // STLiti
  ["stliti", 0.752, 0.259],
  ["华文新魏", 0.781, 0.236],
  // STXinwei
  ["stxinwei", 0.781, 0.236],
  ["华文琥珀", 0.798, 0.233],
  // STHupo
  ["sthupo", 0.798, 0.233],
  ["华文中宋", 0.912, 0.225],
  // STZhongsong
  ["stzhongsong", 0.912, 0.225],
  ["calibri", 0.95215, 0.26855],
  ["times new roman", 0.89111, 0.21631],
  ["arial", 0.90527, 0.21191],
  ["courier new", 0.83252, 0.30029],
  ["hiragino sans gb", 0.951, 0.211]
], yl = [1.05811, 0.26172];
function En(t) {
  const a = String(t || "").toLowerCase();
  let n = null, e = 1 / 0;
  for (const [s, r, l] of xl) {
    const m = a.indexOf(s);
    m >= 0 && m < e && (e = m, n = [r, l]);
  }
  return n || yl;
}
function nn(t) {
  const [a, n] = En(t);
  return tn * n / (a + n);
}
const hl = 0.9, pl = {
  base: 0.9,
  auto: 0.9,
  ctr: 1,
  t: 1.0333
};
function ul(t) {
  return pl[t == null ? void 0 : t.fontAlign] ?? hl;
}
const gl = { ctr: 1, t: 1.0333 };
function wl(t, a) {
  const n = a.lineSpacing, e = t.maxFontSize * tn, s = (n == null ? void 0 : n.explicit) && n.type === "points" && n.value > e, r = (n == null ? void 0 : n.explicit) && n.type === "percent" && n.value > 1;
  if (s || r) {
    const u = s ? n.value / e : n.value;
    return t.maxFontSize * ul(a) * u;
  }
  const l = gl[a == null ? void 0 : a.fontAlign];
  if (l && !(n != null && n.explicit))
    return t.maxFontSize * l;
  const m = t.segments.length ? t.segments.map((u) => u.style) : a.runs.map((u) => u.style);
  let c = 0, i = 0, f = 0;
  for (const u of m) {
    const p = (u == null ? void 0 : u.fontSize) || t.maxFontSize;
    c = Math.max(c, p * nn(u == null ? void 0 : u.fontFamily)), p >= t.maxFontSize - 0.01 && (i += 1, u != null && u.syntheticBold && (f += 1));
  }
  c || (c = t.maxFontSize * nn(null));
  const o = i > 0 && f === i, x = t.maxFontSize * tn - c, d = o ? (t.maxFontSize + 8) / 102 : 0;
  return (n == null ? void 0 : n.explicit) && n.type === "percent" && n.value < 1 ? x * n.value - d : x - d;
}
function Le(t, a) {
  const n = (t == null ? void 0 : t.localName) === "txBody" ? t : st(t, "txBody"), e = n ? st(n, "lstStyle") : t;
  return st(e, `lvl${Math.min(9, a + 1)}pPr`) || st(e, "defPPr");
}
function Al(t, a, n = null, e = null, s = []) {
  const r = s.find((p) => (p == null ? void 0 : p.localName) === "txBody"), l = st(t, "txBody") || r || null;
  if (!l) return null;
  const m = st(l, "bodyPr"), c = s.map((p) => (p == null ? void 0 : p.localName) === "txBody" ? st(p, "bodyPr") : null).filter(Boolean), i = Tt(
    n ? xt(n, "fontRef") : null,
    a
  ), f = [], o = Qt(l, "p").map((p) => {
    var D;
    const w = st(p, "pPr"), A = Number(G(w, "lvl", 0)), b = st(w, "defRPr"), M = st(p, "endParaRPr"), v = s.map((C) => Le(C, A)).filter(Boolean), N = Le(l, A);
    N && v.unshift(N);
    const S = [
      b,
      ...v.map((C) => st(C, "defRPr"))
    ].filter(Boolean), B = [];
    for (const C of jt(p))
      if (C.localName === "r" || C.localName === "fld") {
        const tt = ((D = st(C, "t")) == null ? void 0 : D.textContent) || "";
        B.push({
          text: tt,
          style: oa(
            st(C, "rPr"),
            S,
            a,
            i,
            e
          )
        });
      } else C.localName === "br" && B.push({
        text: `
`,
        style: oa(
          st(C, "rPr"),
          S,
          a,
          i,
          e
        )
      });
    (!B.length || B.every((C) => C.text === "")) && B.push({
      text: "",
      style: oa(
        null,
        [...S, M].filter(Boolean),
        a,
        i,
        e
      )
    });
    let F = null;
    const L = [w, ...v].filter(Boolean), j = L.map((C) => {
      const tt = st(C, "buChar");
      return tt ? { charNode: tt, owner: C } : null;
    }).find(Boolean), g = (j == null ? void 0 : j.charNode) || null, P = L.map((C) => st(C, "buAutoNum")).find(Boolean), I = L.map((C) => st(C, "buNone")).find(Boolean), E = B.some((C) => C.text !== "" && C.text !== `
`);
    if (!I && g && E) {
      const C = G(g, "char", "•"), tt = j ? st(j.owner, "buFont") : null;
      F = il(tt ? G(tt, "typeface", "") : "", C) || C;
    } else if (!I && P && E) {
      const C = Number(G(P, "startAt", 1));
      f[A] = f[A] == null ? C : f[A] + 1, f.length = A + 1;
      const tt = f[A];
      F = G(P, "type", "arabicPeriod").includes("Paren") ? `${tt})` : `${tt}.`;
    }
    const Z = L.map((C) => st(C, "tabLst")).find(Boolean), T = Z ? Qt(Z, "tab").map((C) => ({
      pos: vt(Number(G(C, "pos", 0))),
      algn: G(C, "algn", "l")
    })) : [], q = Math.max(1, ...B.map((C) => C.style.fontSize));
    return {
      runs: B,
      tabs: T,
      align: Rt(w, v, "algn", "l"),
      // `a:fontAlgn` — see FONT_ALIGN_BASELINE_PER_LINE. Default is `base`, which is
      // the model this file has always implemented, so absent/auto/base all cost 0.
      fontAlign: Rt(w, v, "fontAlgn", "base"),
      latinLineBreak: _t(Rt(w, v, "latinLnBrk", "0")),
      eastAsianLineBreak: _t(Rt(w, v, "eaLnBrk", "1")),
      hangingPunct: _t(Rt(w, v, "hangingPunct", "1")),
      level: A,
      bullet: F,
      marginLeft: vt(Rt(w, v, "marL", A * 457200)),
      indent: vt(Rt(w, v, "indent", F ? -228600 : 0)),
      // ⭐ R47：段落**自身**的 `a:pPr` 是否声明了 `indent`（**不沿继承链**）。
      // Office 用它决定「行首手工半角空格」是被折进首行缩进还是当真字形排入，
      // 见 wrapStyledRuns 的判据。⚠️ 必须是「自身声明」而不是 `indent !== 0`：
      // real-4 的母版给正文带了 indent=711200，s28 目标段靠继承拿到 56pt 但
      // **自身未声明**，Office 照样把那个半角空格当字形排出来（实测）。
      indentDeclared: G(w, "indent", null) !== null,
      lineSpacing: ys(w, v),
      spaceBefore: an(
        w,
        v,
        "spcBef",
        q
      ),
      spaceAfter: an(
        w,
        v,
        "spcAft",
        q
      )
    };
  }), x = $a(m, c, "normAutofit"), d = $a(m, c, "spAutoFit"), y = $a(m, c, "noAutofit"), u = x ? Math.max(0.01, Number(G(x, "fontScale", 1e5)) / 1e5) : 1;
  if (u !== 1)
    for (const p of o)
      for (const w of p.runs)
        w.style = { ...w.style, fontSize: w.style.fontSize * u };
  return {
    paragraphs: o,
    vertical: Rt(m, c, "vert", "horz"),
    wrap: Rt(m, c, "wrap", "square") !== "none",
    autoFit: x ? "normal" : d ? "shape" : y ? "none" : null,
    fontScale: u,
    anchor: Rt(m, c, "anchor", "t"),
    insetLeft: vt(Rt(m, c, "lIns", 91440)),
    insetRight: vt(Rt(m, c, "rIns", 91440)),
    insetTop: vt(Rt(m, c, "tIns", 45720)),
    insetBottom: vt(Rt(m, c, "bIns", 45720))
  };
}
function Wt(t) {
  const a = xt(t, "cNvPr");
  return G(a, "id", null);
}
async function bl(t, a, n, e, s, r = {}) {
  const l = st(t, "spPr"), m = _a(l), c = r.inheritedShape ? _a(st(r.inheritedShape, "spPr")) : null, i = m || c;
  if (!i) return null;
  const f = st(t, "style"), o = xt(l, "prstGeom"), x = o ? null : xt(l, "custGeom"), d = x ? us(x) : null, y = d ? "custGeom" : G(o, "prst", "rect"), u = {};
  for (const b of $t(o && st(o, "avLst"), "gd")) {
    const M = G(b, "fmla", ""), v = Number(M.replace(/^val\s+/, ""));
    Number.isFinite(v) && (u[G(b, "name", "adj")] = v);
  }
  const p = Al(t, e, f, a, r.inheritedTextSources || []), w = xt(t, "cNvPr"), A = xt(l, "blipFill");
  if (A && a) {
    const b = await bs(l, a, n, e);
    if (b)
      return {
        type: "image",
        spid: Wt(t),
        name: G(w, "name", "Shape"),
        ...i,
        src: b,
        opacity: ps(xt(A, "blip")),
        fallback: !1
      };
  }
  return {
    type: "shape",
    spid: Wt(t),
    name: G(w, "name", "Shape"),
    placeholderType: r.placeholderType || null,
    ...i,
    preset: y,
    customGeometry: d,
    adjustments: u,
    fill: Da(l, f, e, { w: i.width, h: i.height }, s),
    line: is(l, f, e),
    shadow: Kr(l, f, e),
    text: p,
    fallback: ![
      "rect",
      "roundRect",
      "ellipse",
      "triangle",
      "rtTriangle",
      "diamond",
      "line",
      "leftArrow",
      "rightArrow",
      "upArrow",
      "downArrow",
      "homePlate",
      "pentagon",
      "wedgeRoundRectCallout",
      "wedgeRectCallout",
      "chevron",
      "heart",
      "star5",
      "bentUpArrow",
      "parallelogram",
      "flowChartInputOutput",
      "leftBrace",
      "rightBrace",
      "bentConnector2",
      "bentConnector3",
      "straightConnector1",
      "cloud",
      "cloudCallout",
      // custGeom 已实现真实路径求值（见上面 parseShape 里的注释），不是回退。
      "custGeom"
    ].includes(y)
  };
}
function vl(t, a) {
  const n = st(t, "spPr"), e = _a(n);
  if (!e) return null;
  const s = xt(n, "prstGeom");
  return {
    type: "line",
    spid: Wt(t),
    ...e,
    preset: G(s, "prst", "straightConnector1"),
    fill: "none",
    line: is(n, st(t, "style"), a),
    fallback: !1
  };
}
function ps(t) {
  let a = 1;
  const n = xt(t, "alphaModFix"), e = xt(t, "alphaMod"), s = xt(t, "alphaOff");
  return n && (a *= Number(G(n, "amt", 1e5)) / 1e5), e && (a *= Number(G(e, "amt", 1e5)) / 1e5), s && (a += Number(G(s, "amt", 0)) / 1e5), Math.max(0, Math.min(1, a));
}
function us(t) {
  const a = (s) => jt(s).filter((r) => r.localName === "pt").map((r) => ({ x: G(r, "x", "0"), y: G(r, "y", "0") })), n = (s) => $t(st(t, s), "gd").map((r) => ({
    name: G(r, "name", ""),
    fmla: G(r, "fmla", "")
  })), e = $t(st(t, "pathLst"), "path").map((s) => {
    const r = [];
    for (const l of jt(s))
      switch (l.localName) {
        case "moveTo":
          r.push({ c: "M", pts: a(l) });
          break;
        case "lnTo":
          r.push({ c: "L", pts: a(l) });
          break;
        case "cubicBezTo":
          r.push({ c: "C", pts: a(l) });
          break;
        case "quadBezTo":
          r.push({ c: "Q", pts: a(l) });
          break;
        case "arcTo":
          r.push({
            c: "A",
            wR: G(l, "wR", "0"),
            hR: G(l, "hR", "0"),
            stAng: G(l, "stAng", "0"),
            swAng: G(l, "swAng", "0")
          });
          break;
        case "close":
          r.push({ c: "Z" });
          break;
      }
    return {
      w: Number(G(s, "w", "0")),
      h: Number(G(s, "h", "0")),
      cmds: r
    };
  });
  return { av: n("avLst"), gd: n("gdLst"), paths: e };
}
async function gs(t, a, n, e, s) {
  const r = st(t, "spPr"), l = _a(r);
  if (!l) return null;
  const m = As(t, l, a, s), c = (() => {
    const b = xt(r, "custGeom");
    return b ? Ue(us(b), l.width, l.height, {}) : null;
  })(), i = Wt(t);
  (i == null || i === "") && s.diagnostics.add({
    code: "shape.missing-id",
    severity: "warn",
    scope: { part: "pic" },
    message: "图片 cNvPr 缺 id（spid 无法追踪）"
  });
  const f = xt(t, "blip"), o = Pt(f, "embed"), x = a.get(o);
  if (!x)
    return s.diagnostics.add({
      code: "media.dangling-embed",
      severity: "warn",
      scope: { part: o || null },
      message: `图片 r:embed 指向不存在的 rId：${o || "(空)"}`
    }), { type: "unsupported", ...l, label: "Missing image", fallback: !0 };
  if (x.external)
    return { type: "unsupported", ...l, label: "External image", fallback: !0 };
  const d = n.file(x.path);
  if (!d)
    return s.diagnostics.add({
      code: "media.file-missing",
      severity: "warn",
      scope: { part: x.path },
      message: `关系指向的媒体文件不存在：${x.path}`
    }), { type: "unsupported", ...l, label: "Missing image", fallback: !0 };
  const y = Ia(x.path), u = await d.async("uint8array");
  if (ks(n, x.path, u), u.byteLength > $e)
    return s.diagnostics.add({
      code: "media.over-entry-budget",
      severity: "warn",
      scope: { part: x.path },
      message: `媒体 ${x.path} 解压后 ${u.byteLength} 字节 > 单文件预算 ${$e}`
    }), { type: "unsupported", ...l, label: "Image too large", fallback: !0 };
  if (s.mediaBudget.totalBytes += u.byteLength, s.mediaBudget.totalBytes > ke)
    return s.diagnostics.add({
      code: "media.over-total-budget",
      severity: "warn",
      scope: { part: x.path },
      message: `媒体累计 ${s.mediaBudget.totalBytes} 字节 > 总量预算 ${ke}`
    }), { type: "unsupported", ...l, label: "Image too large", fallback: !0 };
  const p = Math.max(256, Math.min(2048, Math.ceil(l.width * 4))), w = Math.max(256, Math.min(2048, Math.ceil(l.height * 4))), A = await Ke(
    u,
    y,
    p,
    w,
    l.width,
    ms(f, e),
    // 内嵌 PDF 渲染失败时 mediaToDataUrl 会**继续回退**并多半成功返回一张残缺图，
    // 只看 `src` 分辨不出来 ⇒ 让它把这条诊断报进 deck.diagnostics。
    (b) => s.diagnostics.add({
      ...b,
      severity: "warn",
      scope: { part: x.path }
    })
  );
  return A ? {
    type: "image",
    spid: Wt(t),
    ...l,
    ...m ? { media: m } : {},
    src: A,
    opacity: ps(f),
    geometryPath: c,
    crop: (() => {
      const b = xt(t, "srcRect");
      if (!b) return null;
      const M = {
        left: Number(G(b, "l", 0)) / 1e5,
        top: Number(G(b, "t", 0)) / 1e5,
        right: Number(G(b, "r", 0)) / 1e5,
        bottom: Number(G(b, "b", 0)) / 1e5
      };
      return Object.values(M).some((v) => v > 0) ? M : null;
    })(),
    duotone: (() => {
      const b = xt(f, "duotone");
      if (!b) return null;
      const M = jt(b).map((v) => fa(v, e)).filter(Boolean);
      return M.length >= 2 ? { dark: M[0], light: M[1] } : null;
    })(),
    // a:lum bright（1/100000）：-100000 把抠像图压成纯黑剪影，不解析就会显示彩色原图。
    lumBrightness: (() => {
      const b = st(f, "lum") || xt(f, "lum"), M = Number(G(b, "bright", NaN));
      return !Number.isFinite(M) || M === 0 ? null : Math.max(0, 1 + M / 1e5);
    })(),
    fallback: !1
  } : (s.diagnostics.add({
    code: "media.decode-failed",
    severity: "warn",
    scope: { part: x.path },
    message: `媒体解码失败：${x.path}（${y}）`
  }), {
    type: "unsupported",
    ...l,
    label: y.split("/").pop().toUpperCase(),
    fallback: !0
  });
}
function ws(t, a) {
  if (!t) return t;
  let n = parseInt(t.slice(0, 2), 16) / 255, e = parseInt(t.slice(2, 4), 16) / 255, s = parseInt(t.slice(4, 6), 16) / 255;
  const r = (f) => Math.max(0, Math.min(1, f)), l = (f) => f <= 0.04045 ? f / 12.92 : Math.pow((f + 0.055) / 1.055, 2.4), m = (f) => f <= 31308e-7 ? f * 12.92 : 1.055 * Math.pow(f, 1 / 2.4) - 0.055, c = (f, o, x) => {
    const d = Math.max(f, o, x), y = Math.min(f, o, x), u = (d + y) / 2;
    if (d === y) return [0, 0, u];
    const p = d - y, w = u > 0.5 ? p / (2 - d - y) : p / (d + y);
    let A;
    return d === f ? A = (o - x) / p + (o < x ? 6 : 0) : d === o ? A = (x - f) / p + 2 : A = (f - o) / p + 4, [A / 6, w, u];
  }, i = (f, o, x) => {
    if (o === 0) return [x, x, x];
    const d = (p, w, A) => {
      let b = A;
      return b < 0 && (b += 1), b > 1 && (b -= 1), b < 1 / 6 ? p + (w - p) * 6 * b : b < 1 / 2 ? w : b < 2 / 3 ? p + (w - p) * (2 / 3 - b) * 6 : p;
    }, y = x < 0.5 ? x * (1 + o) : x + o - x * o, u = 2 * x - y;
    return [
      d(u, y, f + 1 / 3),
      d(u, y, f),
      d(u, y, f - 1 / 3)
    ];
  };
  for (const [f, o] of a) {
    const x = o / 1e5;
    if (f === "tint")
      n = m(r(l(n) * x + (1 - x))), e = m(r(l(e) * x + (1 - x))), s = m(r(l(s) * x + (1 - x)));
    else if (f === "shade")
      n = m(r(l(n) * x)), e = m(r(l(e) * x)), s = m(r(l(s) * x));
    else if (f === "lumMod") {
      const [d, y, u] = c(n, e, s);
      [n, e, s] = i(d, y, r(u * x));
    } else if (f === "lumOff") {
      const [d, y, u] = c(n, e, s);
      [n, e, s] = i(d, y, r(u + x));
    } else if (f === "satMod") {
      const [d, y, u] = c(n, e, s);
      [n, e, s] = i(d, r(y * x), u);
    } else if (f === "gamma" || f === "invGamma") {
      const d = f === "gamma" ? m : l;
      n = d(r(n)), e = d(r(e)), s = d(r(s));
    }
  }
  return `#${[n, e, s].map((f) => Math.round(r(f) * 255).toString(16).padStart(2, "0")).join("")}`;
}
function fa(t, a) {
  if (!t) return null;
  const n = ls(t, a);
  if (!n) return null;
  const e = [];
  let s = 1;
  for (const c of jt(t)) {
    const i = c.localName, f = Number(G(c, "val", 0));
    i === "alpha" ? s = f / 1e5 : i === "alphaMod" ? s *= f / 1e5 : i === "alphaOff" ? s += f / 1e5 : i === "gamma" || i === "invGamma" ? e.push([i, 0]) : i && f && e.push([i, f]);
  }
  const r = e.length ? ws(n.slice(1), e) : n, l = Math.max(0, Math.min(1, s));
  if (l >= 0.999) return r;
  const m = Math.round(l * 255).toString(16).padStart(2, "0");
  return `${r.slice(0, 7)}${m}`;
}
async function Ll(t, a) {
  const n = /* @__PURE__ */ new Map(), e = await t.readXmlPart("ppt/tableStyles.xml", !1);
  if (!e) return n;
  for (const s of $t(e, "tblStyle")) {
    const r = G(s, "styleId");
    if (!r) continue;
    const l = {};
    for (const m of jt(s)) {
      const c = m.localName, i = st(m, "tcStyle"), f = st(m, "tcTxStyle"), o = i ? st(i, "fill") : null, x = o ? st(o, "solidFill") : null, d = x ? xt(x, "schemeClr") || xt(x, "srgbClr") : null;
      if (l[c] = {
        fill: d ? fa(d, a) : null,
        textColor: null,
        bold: !1
      }, f) {
        const y = xt(f, "fontRef"), u = y ? jt(y)[0] : null;
        l[c].textColor = u ? fa(u, a) : null;
        const p = xt(f, "schemeClr");
        p && (l[c].textColor = fa(p, a)), G(f, "b") === "on" && (l[c].bold = !0);
      }
    }
    n.set(r, l);
  }
  return n;
}
function Rl(t, a) {
  var s;
  const n = st(t, "txBody"), e = [];
  if (n) {
    const r = st(n, "bodyPr"), l = [];
    for (const m of Qt(n, "p")) {
      const c = st(m, "pPr"), i = Number(G(c, "lvl", 0)), f = st(c, "defRPr"), o = st(m, "endParaRPr"), x = f, d = [];
      for (const M of jt(m))
        if (M.localName === "r" || M.localName === "fld") {
          const v = ((s = st(M, "t")) == null ? void 0 : s.textContent) || "";
          d.push({
            text: v,
            style: oa(
              st(M, "rPr"),
              x,
              a,
              null,
              null
            )
          });
        } else M.localName === "br" && d.push({
          text: `
`,
          style: oa(
            st(M, "rPr"),
            x,
            a,
            null,
            null
          )
        });
      d.length || d.push({
        text: "",
        style: oa(
          null,
          f || o,
          a,
          null,
          null
        )
      });
      let y = null;
      const u = st(c, "buChar"), p = st(c, "buAutoNum"), w = st(c, "buNone"), A = d.some((M) => M.text !== "" && M.text !== `
`);
      if (!w && u && A)
        y = G(u, "char", "•");
      else if (!w && p && A) {
        const M = Number(G(p, "startAt", 1));
        l[i] = l[i] == null ? M : l[i] + 1, y = `${l[i]}.`;
      }
      const b = Math.max(1, ...d.map((M) => M.style.fontSize));
      e.push({
        runs: d,
        align: G(c, "algn", "l"),
        latinLineBreak: _t(G(c, "latinLnBrk", "0")),
        eastAsianLineBreak: _t(G(c, "eaLnBrk", "1")),
        hangingPunct: _t(G(c, "hangingPunct", "1")),
        level: i,
        bullet: y,
        marL: vt(G(c, "marL", 0)),
        indent: vt(G(c, "indent", 0)),
        // ⭐ R47：同上，「自身 pPr 是否声明 indent」。
        indentDeclared: G(c, "indent", null) !== null,
        lineSpacing: ys(c),
        spaceBefore: an(
          c,
          [],
          "spcBef",
          b
        ),
        spaceAfter: an(
          c,
          [],
          "spcAft",
          b
        )
      });
    }
    return {
      paragraphs: e,
      wrap: G(r, "wrap", "square") !== "none",
      anchor: G(r, "anchor", "t"),
      insetLeft: vt(G(r, "lIns", 91440)),
      insetRight: vt(G(r, "rIns", 91440)),
      insetTop: vt(G(r, "tIns", 45720)),
      insetBottom: vt(G(r, "bIns", 45720))
    };
  }
  return null;
}
function Ml(t, a, n, e, s, r) {
  if (!r) return null;
  const l = _t(G(s, "firstRow", "0")), m = _t(G(s, "lastRow", "0")), c = _t(G(s, "firstCol", "0")), i = _t(G(s, "lastCol", "0")), f = _t(G(s, "bandRow", "0")), o = _t(G(s, "bandCol", "0"));
  if (l && t === 0 && r.firstRow) return r.firstRow;
  if (m && t === n - 1 && r.lastRow) return r.lastRow;
  if (c && a === 0 && r.firstCol) return r.firstCol;
  if (i && a === e - 1 && r.lastCol) return r.lastCol;
  if (f && r.band1H) {
    const x = l ? t - 1 : t;
    if (x >= 0 && x % 2 === 0) return r.band1H;
  }
  if (f && r.band2H) {
    const x = l ? t - 1 : t;
    if (x >= 0 && x % 2 === 1) return r.band2H;
  }
  if (o && r.band1V) {
    const x = c ? a - 1 : a;
    if (x >= 0 && x % 2 === 0) return r.band1V;
  }
  return r.wholeTbl || null;
}
function $l(t, a, n, e) {
  const s = xt(t, "tbl");
  if (!s) return null;
  const r = st(s, "tblGrid"), l = Qt(r, "gridCol").map(
    (w) => vt(G(w, "w", 914400))
  ), m = st(s, "tblPr"), c = _t(G(m, "firstRow", "0")), i = _t(G(m, "bandRow", "0")), f = xt(m, "tableStyleId"), o = f ? f.textContent.trim() : null;
  let x = o && n && n.get(o) || null;
  if (!x && o === "{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}") {
    const w = a.accent1 || "#4472c4", A = a.lt1 || "#ffffff", b = { color: A, width: vt(12700) }, M = { color: A, width: vt(38100) }, v = { top: b, bottom: b, left: b, right: b };
    x = {
      // ⚠️ 每个区域都显式带上 `borders`（而不是只在 wholeTbl 上写、指望下游回落）：
      // 实测 R1/R2/R3（band 区域）**都有** 1pt 白线，而我方 `resolveCellStyle` 返回的
      // 是**匹配到的那个区域**，band1H/band2H 上若没有 borders 就会一条线都不画。
      // 每个区域各写一份，等价于「band 回落 wholeTbl」，且不依赖对样式 XML 细节的猜测。
      wholeTbl: { fill: "#ffffff", textColor: a.tx1 || "#000000", bold: !1, borders: v },
      firstRow: {
        fill: w,
        textColor: "#ffffff",
        bold: !0,
        borders: { ...v, bottom: M }
      },
      band1H: { fill: Ee(w, 0.6), textColor: a.tx1 || "#000000", bold: !1, borders: v },
      band2H: { fill: Ee(w, 0.8), textColor: a.tx1 || "#000000", bold: !1, borders: v }
    };
  }
  const d = Qt(s, "tr"), y = d.length, u = l.length, p = d.map((w, A) => {
    const b = vt(G(w, "h", 457200));
    let M = 0;
    const v = Qt(w, "tc").map((N) => {
      const S = G(N, "hMerge", "0"), B = G(N, "vMerge", "0"), F = S === "1" || S === "true", L = B === "1" || B === "true", j = st(N, "tcPr"), g = Number(G(N, "gridSpan", "1")), P = Number(G(N, "rowSpan", "1")), I = l.slice(M, M + Math.max(1, g)).reduce((V, K) => V + K, 0), E = j ? Da(j, null, a, { w: I, h: b }, e) : "none", Z = Qr(j, a), T = G(j, "anchor", "t"), q = Rl(N, a), D = vt(G(j, "marL", 91440)), C = vt(G(j, "marR", 91440)), tt = vt(G(j, "marT", 45720)), Q = vt(G(j, "marB", 45720)), J = Ml(
        A,
        M,
        y,
        u,
        m,
        x
      ), dt = Z || (J == null ? void 0 : J.borders) || null, wt = E !== "none" ? E : J != null && J.fill ? J.fill : "none", mt = J != null && J.textColor ? { color: J.textColor, bold: J.bold } : null, pt = M;
      return M += F ? 0 : g, {
        text: q,
        fill: wt,
        anchor: T,
        col: pt,
        gridSpan: g,
        rowSpan: P,
        hMerge: F,
        vMerge: L,
        marL: D,
        marR: C,
        marT: tt,
        marB: Q,
        borders: dt,
        styleOverride: mt
      };
    });
    return { height: b, cells: v };
  });
  return { columnWidths: l, rows: p, firstRow: c, bandRow: i, styleRegions: x, tableProperties: m };
}
const kl = [
  ["videoFile", "video"],
  ["audioFile", "audio"]
];
function jl(t, a) {
  const n = xt(t, "blip");
  if (!n) return null;
  const e = a.get(
    Pt(n, "embed") || Pt(n, "link")
  );
  return !e || e.external ? null : e.path;
}
function As(t, a, n, e) {
  if (!t || !n || !a) return null;
  for (const [s, r] of kl) {
    const l = xt(t, s);
    if (!l) continue;
    const m = xt(t, "media"), c = m && Pt(m, "embed") || Pt(l, "link") || Pt(l, "embed"), i = n.get(c);
    return i ? i.external ? null : {
      kind: r,
      part: i.path,
      mime: Ia(i.path),
      rect: {
        x: a.x,
        y: a.y,
        width: a.width,
        height: a.height
      },
      posterPart: jl(t, n)
    } : (e.diagnostics.add({
      code: "media.dangling-embed",
      severity: "warn",
      scope: { part: c || null },
      message: `媒体 r:link/r:embed 指向不存在的 rId：${c || "(空)"}`
    }), null);
  }
  return null;
}
function _l(t) {
  const a = Array.isArray(t) ? t : [], n = (l) => {
    const m = Number(l == null ? void 0 : l.x), c = Number(l == null ? void 0 : l.y), i = Number(l == null ? void 0 : l.width), f = Number(l == null ? void 0 : l.height);
    return [m, c, i, f].every(Number.isFinite) ? { x: m, y: c, w: i, h: f } : null;
  }, e = (l, m) => !!(l && m) && l.x <= m.x && l.y <= m.y && l.x + l.w >= m.x + m.w && l.y + l.h >= m.y + m.h, s = [], r = (l, m, c) => {
    if (!(!Array.isArray(l) || m > 8))
      for (let i = 0; i < l.length; i += 1) {
        const f = l[i];
        if (!f || typeof f != "object") continue;
        const o = m === 0 ? i : c;
        if (f.media) {
          const x = n(f);
          let d = !1;
          if (o >= 0 && x)
            for (let y = o + 1; y < a.length && !d; y += 1)
              e(n(a[y]), x) && (d = !0);
          s.push({
            id: `m${s.length + 1}`,
            spid: f.spid ?? null,
            ...f.media,
            coveredByLaterShape: d
          });
        }
        Array.isArray(f.children) && r(f.children, m + 1, o), Array.isArray(f.elements) && r(f.elements, m + 1, o);
      }
  };
  return r(a, 0, -1), s;
}
function Cl(t, a) {
  const n = (t == null ? void 0 : t.documentElement) || t;
  if (!n || !a) return [];
  const e = [];
  for (const s of $t(n, "sndTgt")) {
    const r = a.get(Pt(s, "embed"));
    if (!r || r.external) continue;
    const l = r.path;
    e.some((m) => m.part === l) || e.push({ part: l, mime: Ia(l), name: G(s, "name", "") || null });
  }
  return e;
}
async function Sl(t, a, n, e, s, r, l) {
  const m = _a(xt(t, "xfrm"));
  if (!m) return null;
  const c = As(t, m, a, l), i = !!xt(t, "tbl"), f = !!xt(t, "chart"), o = $t(t, "oleObj"), x = o[0] || null, d = o.find((p) => xt(p, "pic")) || null, y = !!x, u = G(x, "progId", "");
  if (y && a && n) {
    const p = d ? xt(d, "pic") : null;
    if (p) {
      const w = await gs(p, a, n, e, l);
      if ((w == null ? void 0 : w.type) === "image") {
        const A = Da(
          st(p, "spPr"),
          null,
          e,
          { w: w.width, h: w.height },
          r
        );
        return {
          ...w,
          backgroundFill: A,
          spid: Wt(t),
          progId: u,
          oleFallback: !0,
          fallback: !1
        };
      }
    }
  }
  if (i) {
    const p = $l(t, e, s, r);
    if (p)
      return {
        type: "table",
        spid: Wt(t),
        ...m,
        table: p,
        fallback: !1
      };
  }
  if (f && a && n) {
    const p = xt(t, "chart"), w = Pt(p, "id"), A = a.get(w);
    if (A && !A.external) {
      const b = n.file(A.path);
      if (b) {
        const M = await b.async("text"), v = (on || rs)(M), N = Q0(v.documentElement, e, l);
        if (N)
          return {
            type: "chart",
            spid: Wt(t),
            ...m,
            chart: N,
            fallback: !1
          };
      }
    }
  }
  return {
    type: "unsupported",
    spid: Wt(t),
    ...m,
    label: f ? "Chart" : "Graphic",
    hideFallback: y,
    fallback: !0,
    // R94：视频 / 音频的元数据随元素一起带出去（渲染不受影响）
    ...c ? { media: c } : {}
  };
}
async function bs(t, a, n, e = null) {
  if (!t) return null;
  const s = st(t, "blipFill") || xt(t, "blipFill");
  if (!s) return null;
  const r = st(s, "blip") || xt(s, "blip");
  if (!r) return null;
  const l = Pt(r, "embed"), m = a.get(l);
  if (!m || m.external) return null;
  const c = n.file(m.path);
  if (!c) return null;
  const i = Ia(m.path), f = await c.async("uint8array");
  return ks(n, m.path, f), await Ke(f, i, 2048, 2048, 0, ms(r, e));
}
function gn(t, a) {
  if (!t) return null;
  for (const n of t.values())
    if (n.type && n.type.endsWith(a))
      return n;
  return null;
}
async function wn(t, a, n, e, s, r) {
  const l = xt(t, "bg");
  if (!l) return null;
  const m = st(l, "bgPr");
  if (m) {
    const i = await bs(m, n, e, a);
    return i ? { type: "image", value: i } : { type: "color", value: Da(m, null, a, s, r) || "#ffffff" };
  }
  const c = st(l, "bgRef");
  return c ? { type: "color", value: Tt(c, a) || "#ffffff" } : null;
}
async function Fl(t, a, n) {
  const e = {
    layoutDocument: null,
    layoutRelationships: /* @__PURE__ */ new Map(),
    masterDocument: null,
    masterRelationships: /* @__PURE__ */ new Map(),
    themePath: null
  }, s = gn(a, "/slideLayout");
  if (!s || (e.layoutDocument = await t.readXmlPart(s.path, !1), !e.layoutDocument)) return e;
  const r = await t.readXmlPart(Ka(s.path), !1);
  e.layoutRelationships = r ? Qa(r, s.path, n) : /* @__PURE__ */ new Map();
  const l = gn(e.layoutRelationships, "/slideMaster");
  if (!l || (e.masterDocument = await t.readXmlPart(l.path, !1), !e.masterDocument)) return e;
  const m = await t.readXmlPart(Ka(l.path), !1);
  e.masterRelationships = m ? Qa(m, l.path, n) : /* @__PURE__ */ new Map();
  const c = gn(e.masterRelationships, "/theme");
  return e.themePath = (c == null ? void 0 : c.path) || null, e;
}
async function El(t, a, n, e, s, r, l) {
  const m = await wn(a, n, e, t, r, l);
  if (m) return m;
  if (s.layoutDocument) {
    const c = await wn(
      s.layoutDocument,
      n,
      s.layoutRelationships,
      t,
      r,
      l
    );
    if (c) return c;
  }
  if (s.masterDocument) {
    const c = await wn(
      s.masterDocument,
      n,
      s.masterRelationships,
      t,
      r,
      l
    );
    if (c) return c;
  }
  return { type: "color", value: "#ffffff" };
}
function vs(t) {
  const a = xt(t, "nvPr");
  return !!(a && xt(a, "ph"));
}
function In(t) {
  const a = xt(xt(t, "nvPr"), "ph");
  return a ? {
    type: G(a, "type", "body"),
    idx: G(a, "idx", null)
  } : null;
}
const Il = { ctrTitle: ["title"], title: ["ctrTitle"] };
function Re(t, a) {
  if (!t || !a) return null;
  const n = $t(t, "sp").filter(vs);
  if (a.idx !== null) {
    const s = n.find((r) => {
      var l;
      return ((l = In(r)) == null ? void 0 : l.idx) === a.idx;
    });
    if (s) return s;
  }
  const e = [a.type, ...Il[a.type] || []];
  for (const s of e) {
    const r = n.find((l) => {
      var m;
      return ((m = In(l)) == null ? void 0 : m.type) === s;
    });
    if (r) return r;
  }
  return null;
}
function Dl(t, a) {
  const n = xt(t, "txStyles");
  return n ? a === "title" || a === "ctrTitle" ? st(n, "titleStyle") : ["body", "obj", "subTitle"].includes(a) ? st(n, "bodyStyle") : st(n, "otherStyle") : null;
}
function Ls(t, a) {
  const n = a.width / a.chExt.cx, e = a.height / a.chExt.cy;
  if (t.x !== void 0 && (t.x = a.x + (t.x - a.chOff.x) * n, t.y = a.y + (t.y - a.chOff.y) * e, t.width !== void 0 && (t.width *= n), t.height !== void 0 && (t.height *= e)), t.type === "group")
    for (const s of t.elements) Ls(s, a);
}
const Tl = /* @__PURE__ */ new Set(["shape", "line", "image", "chart", "group"]);
function Rs(t) {
  return Tl.has(t.type) ? t.type !== "group" || t.elements.every(Rs) : !1;
}
function Ms(t, a) {
  if (t.x !== void 0 && t.width !== void 0 && a.flipH && (t.x = 2 * (a.x + a.width / 2) - t.x - t.width), t.y !== void 0 && t.height !== void 0 && a.flipV && (t.y = 2 * (a.y + a.height / 2) - t.y - t.height), a.flipH && (t.flipH = !t.flipH, t.rotation = -(t.rotation || 0)), a.flipV && (t.flipV = !t.flipV, t.rotation = -(t.rotation || 0)), t.type === "group")
    for (const n of t.elements) Ms(n, a);
}
async function Va(t, a, n, e, s, r, l = {}, m) {
  const c = (t == null ? void 0 : t.localName) === "grpSp" ? t : xt(t, "spTree"), i = [], f = l.skipPlaceholders === !0;
  for (const o of jt(c)) {
    if (f && vs(o) || Bl(o)) continue;
    if (o.localName === "grpSp") {
      const d = await Va(
        o,
        a,
        n,
        e,
        s,
        r,
        { ...l, sourceLevel: l.sourceLevel || "slide" },
        m
      ), y = st(o, "grpSpPr"), u = y ? st(y, "xfrm") : null;
      if (u) {
        const p = Pl(u);
        if (p && p.chExt.cx > 0 && p.chExt.cy > 0) {
          for (const A of d)
            Ls(A, p);
          const w = (p.flipH || p.flipV) && d.every(Rs);
          if (w) for (const A of d) Ms(A, p);
          i.push({
            type: "group",
            spid: Wt(o),
            sourceLevel: l.sourceLevel || "slide",
            x: p.x,
            y: p.y,
            width: p.width,
            height: p.height,
            rotation: p.rotation,
            // 烘焙过的 flip 已经落到子元素身上，组自己不能再翻一次。
            flipH: w ? !1 : p.flipH,
            flipV: w ? !1 : p.flipV,
            elements: d,
            fallback: !1
          });
          continue;
        }
      }
      i.push(...d);
      continue;
    }
    let x = null;
    if (o.localName === "sp") {
      const d = In(o), y = d ? Re(l.placeholderLayoutDocument, d) : null, u = d ? Re(l.placeholderMasterDocument, d) : null, w = [y, u].find(
        (b) => b && xt(b, "xfrm")
      ) || y || u, A = [
        y ? st(y, "txBody") : null,
        u ? st(u, "txBody") : null,
        d ? Dl(l.placeholderMasterDocument, d.type) : null
      ].filter(Boolean);
      x = await bl(o, a, n, e, r, {
        inheritedShape: w,
        inheritedTextSources: A,
        placeholderType: (d == null ? void 0 : d.type) || null,
        slideSize: l.slideSize
      });
    }
    o.localName === "pic" && (x = await gs(o, a, n, e, m)), o.localName === "cxnSp" && (x = vl(o, e)), o.localName === "graphicFrame" && (x = await Sl(o, a, n, e, s, r, m)), x && (x.sourceLevel = l.sourceLevel || "slide", i.push(x));
  }
  return i;
}
function Bl(t) {
  const a = xt(t, "cNvPr");
  if (!a) return !1;
  const n = String(G(a, "hidden", "0")).toLowerCase();
  return n === "1" || n === "true";
}
function Pl(t) {
  if (!t) return null;
  const a = st(t, "off"), n = st(t, "ext"), e = st(t, "chOff"), s = st(t, "chExt");
  return !a || !n ? null : {
    x: vt(G(a, "x", 0)),
    y: vt(G(a, "y", 0)),
    width: vt(G(n, "cx", 0)),
    height: vt(G(n, "cy", 0)),
    chOff: e ? { x: vt(G(e, "x", 0)), y: vt(G(e, "y", 0)) } : { x: 0, y: 0 },
    chExt: s ? { cx: vt(G(s, "cx", 1)), cy: vt(G(s, "cy", 1)) } : { cx: 1, cy: 1 },
    rotation: Number(G(t, "rot", 0)) / 6e4,
    flipH: _t(G(t, "flipH")),
    flipV: _t(G(t, "flipV"))
  };
}
function Nl(t) {
  const a = String(G(t, "path", "") || "").trim();
  if (!a) return null;
  const n = a.split(/[\s,]+/).filter(Boolean), e = [], s = [];
  let r = 0;
  for (; r < n.length; ) {
    const m = n[r];
    if (/^[MLml]$/.test(m)) {
      s.push(m.toUpperCase()), r += 1;
      continue;
    }
    if (/^[Zz]$/.test(m)) {
      r += 1;
      continue;
    }
    const c = Number(n[r]), i = Number(n[r + 1]);
    if (!e.length && !s.length && s.push("M"), !Number.isFinite(c) || !Number.isFinite(i)) return null;
    e.push({ x: c, y: i }), r += 2;
  }
  return s.find((m) => m !== "M" && m !== "L") || e.length < 2 ? null : e;
}
function Ol(t, a = { delay: 0, repeat: 1 }) {
  var L, j;
  const n = xt(t, "spTgt"), e = G(n, "spid", null);
  if (!e) return null;
  const s = st(n, "txEl"), r = s && st(s, "pRg"), l = s && st(s, "charRg"), m = r || l, c = m ? {
    kind: r ? "paragraph" : "character",
    start: Number(G(m, "st", 0)),
    end: Number(G(m, "end", G(m, "st", 0)))
  } : null, i = c ? `${e}:${c.kind}:${c.start}-${c.end}` : String(e), f = st(t, "iterate"), o = st(f, "tmAbs"), x = st(f, "tmPct"), d = o ? Math.max(0, Number(G(o, "val", 0)) || 0) : null, y = f ? {
    type: G(f, "type", "lt"),
    // `tmPct` 是十万分比：10000 = 父时长的 10% = 相邻两个单元的起始间隔。
    // 0 视为「不迭代」——没有间隔就没有逐字效果，退化成整块播放。
    intervalRatio: Math.max(0, Number(G(x, "val", 0)) / 1e5),
    // ⭐ R122：`tmAbs` 是**绝对毫秒**（K1C2L2 slide1 spid9 / slide2 spid17 都是 200ms）。
    //   全库 82 份 pptx 里既有 7 处 iterate 全是 `type="lt"`+`tmPct`，这是首次出现的
    //   `type="wd"`+`tmAbs` 形态；只读 tmPct ⇒ intervalRatio=0 ⇒ hasIterate=false
    //   ⇒ 整块 1ms 出现（Office 真神谕已拍到「逐段出现」）。两者同在时 tmAbs 优先。
    ...d !== null ? { intervalMs: d } : {}
  } : null, u = xt(t, "animEffect");
  let p = 1;
  for (const g of $t(t, "cTn")) {
    const P = Number(G(g, "dur", NaN));
    Number.isFinite(P) && (p = Math.max(p, P));
  }
  const w = {
    fromX: 0,
    toX: 0,
    fromY: 0,
    toY: 0,
    unresolved: []
  };
  let A = null;
  const b = [];
  for (const g of $t(t, "anim")) {
    const P = (j = (L = xt(g, "attrName")) == null ? void 0 : L.textContent) == null ? void 0 : j.trim();
    if (!P) continue;
    const I = $t(g, "tav").map((q) => G(q, "fmla", "")).filter(Boolean);
    if (I.length && /cos|sin|pi|\$/.test(I.join(" "))) {
      w.unresolved.push(`${P}: fmla=${I[0]}`);
      continue;
    }
    const E = $t(g, "tav").map((q) => G(
      xt(q, "strVal") || xt(q, "fltVal") || xt(q, "boolVal"),
      "val",
      ""
    ));
    if (!E.length) continue;
    if (P === "ppt_x" || P === "ppt_y" || P === "ppt_w" || P === "ppt_h" || P === "style.rotation") {
      const q = { ppt_x: "X", ppt_y: "Y", ppt_w: "ScaleX", ppt_h: "ScaleY", "style.rotation": "Rotate" }[P];
      for (const [D, C] of [E[0], E.at(-1)].entries()) {
        const tt = `${D === 0 ? "from" : "to"}${q}`;
        if (P === "style.rotation") {
          const J = Number(C);
          if (!Number.isFinite(J)) {
            w.unresolved.push(`${P}: ${C}`);
            continue;
          }
          A || (A = { fromScaleX: 1, toScaleX: 1, fromScaleY: 1, toScaleY: 1, fromRotate: 0, toRotate: 0 }), A[tt] = J;
          continue;
        }
        const Q = zl(C, w.unresolved);
        P === "ppt_x" || P === "ppt_y" ? w[tt] = Q === null ? 0 : Q : Q !== null && (A || (A = { fromScaleX: 1, toScaleX: 1, fromScaleY: 1, toScaleY: 1, fromRotate: 0, toRotate: 0 }), A[tt] = Q);
      }
      continue;
    }
    const Z = $t(g, "tav").map((q) => ({
      // `tm` 是占该轨道时长的十万分比：tm=50000 → 50%。
      at: Number(G(q, "tm", 0)) / 1e5,
      value: G(
        xt(q, "strVal") || xt(q, "boolVal"),
        "val",
        ""
      )
    })).filter((q) => Number.isFinite(q.at) && (q.value === "visible" || q.value === "hidden"));
    if (!Z.length) continue;
    const T = $t(g, "cTn").map((q) => Number(G(q, "dur", NaN))).filter((q) => Number.isFinite(q) && q > 0);
    b.push({
      attrName: P,
      duration: T.length ? Math.max(...T) : 1,
      keyframes: Z
    });
  }
  const M = xt(t, "animMotion");
  let v = null;
  if (M) {
    const g = Nl(M);
    g ? v = {
      // `relative` = 路径点就是**位移量**；`fixed` = 路径点是绝对位置，位移要减起点。
      relative: G(M, "pathEditMode", "relative") !== "fixed",
      points: g,
      accel: Math.min(1, Math.max(0, Number(G(t, "accel", 0)) || 0) / 1e5),
      decel: Math.min(1, Math.max(0, Number(G(t, "decel", 0)) || 0) / 1e5)
    } : w.unresolved.push(`animMotion path: ${G(M, "path", "")}`);
  }
  const N = xt(t, "cmd"), S = ql(G(N, "cmd", "")), B = [], F = st(t, "subTnLst");
  if (F && a.relationships)
    for (const g of $t(F, "audio")) {
      const P = st(g, "cMediaNode"), I = G(st(P, "cTn"), "masterRel", null);
      for (const E of $t(g, "sndTgt")) {
        const Z = a.relationships.get(Pt(E, "embed"));
        if (!Z || Z.external) continue;
        const T = Z.path;
        B.push({
          part: T,
          mime: Ia(T),
          name: G(E, "name", "") || null,
          ...I ? { masterRel: I } : {}
        });
      }
    }
  return {
    spid: e,
    targetId: i,
    textRange: c,
    trigger: G(t, "nodeType", "clickEffect"),
    presetClass: G(t, "presetClass", "entr"),
    presetId: G(t, "presetID", "0"),
    presetSubtype: G(t, "presetSubtype", "0"),
    filter: G(u, "filter", ""),
    transition: G(u, "transition", ""),
    duration: p,
    iterate: y,
    delay: Math.max(0, Number(a.delay) || 0),
    repeat: Number.isFinite(a.repeat) ? a.repeat : 1,
    repeatIndefinite: a.repeat === Number.POSITIVE_INFINITY,
    motion: w,
    path: v,
    tracks: b,
    ...A ? { transform: A } : {},
    ...S ? { mediaCmd: S } : {},
    ...B.length ? { audio: B } : {}
  };
}
function ql(t) {
  const a = String(t || "").trim();
  if (!a) return null;
  const n = /^playFrom\(\s*([\d.]+)\s*\)$/i.exec(a);
  return n ? { raw: a, action: "playFrom", seconds: Number(n[1]) } : /^togglePause$/i.test(a) ? { raw: a, action: "togglePause" } : /^play$/i.test(a) ? { raw: a, action: "play" } : /^pause$/i.test(a) ? { raw: a, action: "pause" } : /^stop$/i.test(a) ? { raw: a, action: "stop" } : { raw: a, action: "unknown" };
}
const Zl = { ppt_x: 0, ppt_y: 0, ppt_w: 1, ppt_h: 1 };
function zl(t, a) {
  const n = String(t ?? "").trim();
  if (!n) return 0;
  let e = 0, s = 1, r = 0, l = !1;
  for (; r < n.length; ) {
    const m = n[r];
    if (m === "+") {
      s = 1, r += 1;
      continue;
    }
    if (m === "-") {
      s = -1, r += 1;
      continue;
    }
    const c = n.slice(r), i = c.match(/^#?ppt_[xywh]/i);
    if (i) {
      let o = Zl[i[0].replace(/^#/, "").toLowerCase()];
      r += i[0].length;
      const x = n.slice(r).match(/^\s*\/\s*(\d*\.?\d+)/);
      if (x) {
        const d = Number(x[1]);
        if (!d) return null;
        o /= d, r += x[0].length;
      }
      e += s * o, s = 1, l = !0;
      continue;
    }
    const f = c.match(/^\d*\.?\d+/);
    if (f) {
      e += s * Number(f[0]), r += f[0].length, s = 1, l = !0;
      continue;
    }
    return Array.isArray(a) && a.push(n), null;
  }
  return l ? e : null;
}
const Hl = /* @__PURE__ */ new Set(["clickEffect", "withEffect", "afterEffect", "clickPar"]);
function Ul(t) {
  const a = st(t, "stCondLst");
  if (!a) return null;
  let n = null;
  for (const e of jt(a)) {
    const s = G(e, "delay");
    if (s == null || s === "" || s === "indefinite") continue;
    const r = Number(s);
    Number.isFinite(r) && (n = (n || 0) + r);
  }
  return n;
}
function Wl(t) {
  const a = G(t, "repeatCount");
  if (a == null || a === "") return null;
  if (a === "indefinite") return Number.POSITIVE_INFINITY;
  const n = Math.round(Number(a) / 1e3);
  return !Number.isFinite(n) || n < 1 ? null : Math.min(n, 10);
}
function Gl(t, a) {
  let n = !1, e = 0, s = !1;
  const r = (m) => {
    if (m.localName === "cTn") {
      const c = st(m, "stCondLst");
      if (c) {
        s = !0;
        for (const i of jt(c)) {
          const f = G(i, "delay");
          if (f == null || f === "") continue;
          if (f === "indefinite") {
            n = !0;
            continue;
          }
          const o = Number(f);
          Number.isFinite(o) && (e += o);
        }
      }
      return;
    }
    for (const c of jt(m)) r(c);
  };
  if (r(t), n || !s) return { trigger: "click", delay: 0 };
  const l = new Set((a || []).map((m) => m.trigger));
  return l.has("withEffect") ? { trigger: "with", delay: e } : l.has("afterEffect") ? { trigger: "after", delay: e } : { trigger: "auto", delay: e };
}
function Dn(t, a, n, e = !1) {
  if (t.localName === "cTn") {
    const s = { ...a }, r = Ul(t);
    r !== null && !e && (s.delay = (a.delay || 0) + r);
    const l = Wl(t);
    if (l !== null && (s.repeat = l), Hl.has(G(t, "nodeType", ""))) {
      const m = Ol(t, s);
      m && n.push(m);
      return;
    }
    for (const m of jt(t)) Dn(m, s, n);
    return;
  }
  for (const s of jt(t)) Dn(s, a, n, e);
}
function Xl(t, a = null) {
  const n = xt(t, "timing");
  if (!n) return { steps: [], stepMeta: [], initialHidden: [], targets: [], interactiveSpids: [] };
  const e = $t(n, "cTn").find(
    (f) => G(f, "nodeType") === "mainSeq"
  );
  if (!e) return { steps: [], stepMeta: [], initialHidden: [], targets: [], interactiveSpids: [] };
  const s = st(e, "childTnLst"), r = [], l = [];
  for (const f of jt(s)) {
    const o = [];
    Dn(f, { delay: 0, repeat: 1, relationships: a }, o, !0), o.length && (r.push(o), l.push(Gl(f, o)));
  }
  const m = Array.from(new Set(
    r.flat().filter((f) => f.presetClass === "entr").map((f) => f.targetId)
  )), c = Array.from(
    new Map(
      r.flat().map((f) => [
        f.targetId,
        { targetId: f.targetId, spid: f.spid, textRange: f.textRange }
      ])
    ).values()
  ), i = /* @__PURE__ */ new Set();
  for (const f of $t(n, "cTn"))
    if (G(f, "nodeType") === "interactiveSeq")
      for (const o of $t(f, "spTgt")) {
        const x = String(G(o, "spid", "") || "");
        /^\d+$/.test(x) && i.add(x);
      }
  return { steps: r, stepMeta: l, initialHidden: m, targets: c, interactiveSpids: [...i] };
}
function Vl(t) {
  const a = (i) => {
    var f, o;
    return ((o = (f = i.text) == null ? void 0 : f.paragraphs) == null ? void 0 : o.flatMap((x) => x.runs || []).map((x) => x.text).join("").trim()) || "";
  }, n = t.find((i) => i.type === "shape" && i.preset === "roundRect" && i.x < 80 && i.y < 80 && /#de0000|#ff0000/i.test(i.fill || "") && !a(i));
  if (!n || t.flatMap((i) => i.type === "group" ? [i, ...i.elements || []] : [i]).some((i) => a(i) && i.x < 300 && i.y < 100)) return null;
  const s = ["课前复习", "课中探究", "课堂拓展", "知识闯关", "课堂小结", "总结提升", "课文初读", "课文赏析"], l = t.flatMap((i) => i.type === "group" ? [i, ...i.elements || []] : [i]).find((i) => {
    const f = a(i);
    return f && f.length <= 12 && s.some((o) => f.includes(o));
  });
  if (!(l != null && l.text)) return null;
  const m = a(l), c = s.find((i) => m.includes(i)) || m;
  return c ? { header: n, source: l, label: c, sourceText: m } : null;
}
function Yl(t, a) {
  const { header: n, source: e, label: s, sourceText: r } = a, l = {
    ...e.text,
    paragraphs: e.text.paragraphs.map((m) => ({
      ...m,
      runs: m.runs.map((c) => ({
        ...c,
        text: c.text.replace(r, s),
        style: { ...c.style, color: "#ffffff", bold: !0 }
      }))
    })),
    insetLeft: 0,
    insetRight: 0,
    insetTop: 0,
    insetBottom: 0,
    anchor: "ctr"
  };
  t.push({
    ...e,
    spid: `${n.spid || "header"}-text`,
    x: n.x,
    y: n.y,
    width: n.width,
    height: n.height,
    text: l,
    fill: "none",
    line: { color: "none", width: 0, dash: null, headEnd: null, tailEnd: null },
    sourceLevel: "slide",
    fallback: !1
  });
}
async function Me(t, a, n, e, s, r) {
  var N;
  if (!r || !r.diagnostics || !r.compat || !r.mediaBudget)
    throw new Error("parseSlide(...): env 必须包含 { diagnostics, compat, mediaBudget }");
  const l = await t.readXmlPart(a, !0, { transient: !0 }), m = await t.readXmlPart(Ka(a), !1, { transient: !0 }), c = m ? Qa(m, a, r) : /* @__PURE__ */ new Map(), i = await Fl(t, c, r), f = await cs(t, i.themePath), o = await Ll(t, f), x = [], d = l.documentElement, y = G(d, "showMasterSp", "1") !== "0", u = (N = i.layoutDocument) == null ? void 0 : N.documentElement, p = G(u, "showMasterSp", "1") !== "0";
  y && p && i.masterDocument && x.push(
    ...await Va(
      i.masterDocument,
      i.masterRelationships,
      t.zip,
      f,
      o,
      s,
      { skipPlaceholders: !0, sourceLevel: "master" },
      r
    )
  ), i.layoutDocument && x.push(
    ...await Va(
      i.layoutDocument,
      i.layoutRelationships,
      t.zip,
      f,
      o,
      s,
      { skipPlaceholders: !0, sourceLevel: "layout" },
      r
    )
  ), x.push(
    ...await Va(l, c, t.zip, f, o, s, {
      sourceLevel: "slide",
      placeholderLayoutDocument: i.layoutDocument,
      placeholderMasterDocument: i.masterDocument,
      slideSize: n
    }, r)
  );
  const w = Vl(x);
  if (w) {
    const S = r.compat.synthesizeSectionHeader === !0;
    r.diagnostics.add({
      code: "legacy.section-header-synthesis",
      severity: "info",
      scope: { slide: e, spid: w.header.spid ?? null, part: a },
      message: `红色头部（${w.header.x},${w.header.y} ${w.header.width}×${w.header.height}）无文字，页内出现章节词「${w.label}」`,
      strategy: S ? "synthesized" : "skipped"
    }), S && Yl(x, w);
  }
  const A = Xl(l, c), b = _l(x), M = Cl(l, c), v = new Set(
    A.steps.flat().flatMap((S) => (S.audio || []).map((B) => B.part))
  );
  for (const S of M)
    v.has(S.part) || r.diagnostics.add({
      code: "animation.audio-unbound",
      severity: "info",
      scope: { slide: e, part: S.part },
      message: `动画音效 ${S.name || S.part} 不在 mainSeq 点击步内（交互序列或顶层媒体节点），不会随步起播`
    });
  return {
    index: e,
    path: a,
    width: n.width,
    height: n.height,
    background: await El(
      t.zip,
      l,
      f,
      c,
      i,
      { w: n.width, h: n.height },
      s
    ),
    elements: x,
    animation: A,
    media: b,
    animationAudio: M,
    fallbackCount: x.filter((S) => S.fallback).length
  };
}
function Kl(t) {
  let a = 0;
  const n = /* @__PURE__ */ new Set(), e = (s, r) => {
    if (!(r > 12 || s == null)) {
      if (typeof s == "string") {
        s.length > 64 && s.startsWith("data:") && (a += s.length);
        return;
      }
      if (typeof s == "object" && !n.has(s)) {
        if (n.add(s), Array.isArray(s)) {
          for (const l of s) e(l, r + 1);
          return;
        }
        for (const l of Object.keys(s)) e(s[l], r + 1);
      }
    }
  };
  return e(t, 0), a;
}
const An = {
  synthesizeSectionHeader: !1
}, $e = 8 * 1024 * 1024, ke = 64 * 1024 * 1024, Ql = 64 * 1024 * 1024;
function Jl(t) {
  const a = { ...An };
  if (t == null) return a;
  if (typeof t != "object")
    throw new Error("parsePptx(file, { compat }): compat 必须是对象");
  for (const [n, e] of Object.entries(t)) {
    if (!(n in An))
      throw new Error(`未知兼容策略开关 compat.${n}（可用：${Object.keys(An).join(" / ")}）`);
    if (typeof e != "boolean")
      throw new Error(`compat.${n} 必须是布尔值，收到 ${JSON.stringify(e)}`);
    a[n] = e;
  }
  return a;
}
const tm = "\0\0", am = (() => {
  const t = new Uint32Array(256);
  for (let a = 0; a < 256; a += 1) {
    let n = a;
    for (let e = 0; e < 8; e += 1)
      n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
    t[a] = n >>> 0;
  }
  return t;
})();
function $s(t) {
  let a = 4294967295;
  for (let n = 0; n < t.length; n += 1)
    a = am[(a ^ t[n]) & 255] ^ a >>> 8;
  return (a ^ 4294967295) >>> 0;
}
const nm = /(\.xml|\.rels)$/;
async function em(t) {
  const a = [];
  for (const n of Object.keys(t.files)) {
    const e = t.files[n];
    if (!e || e.dir || n == null) continue;
    const s = e._data, r = s && s.compression && typeof s.compression.magic == "string" ? s.compression.magic : null;
    if (!(!(r === tm) && !nm.test(n))) {
      if (r === null) {
        const m = await t.file(n).async("uint8array");
        if (m.length > 0)
          throw new Error(
            `无法判定 ZIP 条目「${n}」的压缩方式，且它非空（${m.length} 字节）：无法确认该用哪种校验，继续解析可能读到坏数据。校验依赖 ZipObject._data.compression.magic，请确认 JSZip 版本为 3.x（本仓库 public/vendor/jszip.min.js 为 3.10.1）。`
          );
        continue;
      }
      if (typeof s.crc32 != "number")
        throw new Error(
          `无法读取 ZIP 条目「${n}」的 CRC32：JSZip 内部结构不符合预期。请确认 JSZip 版本为 3.x（本仓库 public/vendor/jszip.min.js 为 3.10.1）。`
        );
      a.push({ name: n, crc32: s.crc32 >>> 0 });
    }
  }
  for (const n of a) {
    const e = await t.file(n.name).async("uint8array");
    if ($s(e) >>> 0 !== n.crc32)
      throw new Error(`Corrupted zip : CRC32 mismatch (${n.name})`);
  }
  return a.length;
}
function ks(t, a, n) {
  const e = t.file(a), s = e && e._data;
  if (!s || typeof s.crc32 != "number")
    throw new Error(
      `无法读取 ZIP 条目「${a}」的 CRC32，无法确认读到的数据是否完好：请确认 JSZip 版本为 3.x（本仓库 public/vendor/jszip.min.js 为 3.10.1）。`
    );
  if ($s(n) >>> 0 !== s.crc32 >>> 0)
    throw new Error(`Corrupted zip : CRC32 mismatch (${a})`);
}
async function js(t, a = {}) {
  const n = gr(), e = Dr(), s = Jl(a.compat), l = { diagnostics: e, compat: s, mediaBudget: { totalBytes: 0 } }, m = await JSZip.loadAsync(await t.arrayBuffer(), {
    // ⚠️ R2「畸形 ZIP 不静默成功」：唯一的静默点是「STORED + CRC 失配」——
    // STORED 没有校验和，改坏了会静默读到坏数据再渲染坏图；坏 zip 头 / 空文件 /
    // DEFLATE 篡改 / 缺必要文件本就抛错（DEFLATE 自带 Adler-32）。
    // ⭐ R87：原来是 `checkCRC32: true` 让 JSZip 统一校验，但它为算 CRC 会把
    // **整个 zip 全解压一遍**（含全部图片字节）而结果随即丢弃 —— 194 MB 课件
    // `t_parse` 2651 ms，关掉后 129 ms（R86 CPU profile：inflate 48% + 搬运 27%）。
    // ⇒ 关掉全局校验，改由紧随其后的 `verifyOpenIntegrity` 校验「所有 STORED +
    // 所有结构文件」（合计仅 1.5 MB 量级），图片等大件留到读取时由 verifyPartCrc32
    // 校验（那时字节已经解压好了，零额外解压）。保护等价于原设计，打开快 9.7×。
    checkCRC32: !1,
    createFolders: !1
  });
  await em(m);
  const c = Br(m, Hr, { maxBytes: a.partCacheMaxBytes }), i = "ppt/presentation.xml", f = await c.readXmlPart(i), o = await c.readXmlPart(Ka(i)), x = Qa(o, i, l), d = await cs(c), y = Gr(f), p = $t(f, "sldId").map((v) => x.get(Pt(v, "id"))).filter(Boolean).map((v) => v.path);
  if (!p.length)
    throw new Error("没有在 PPTX 中找到幻灯片");
  const w = async (v) => {
    const N = m.file(v);
    return N ? N.async("uint8array") : null;
  };
  if (a.lazy) {
    const v = /* @__PURE__ */ new Map();
    let N = 0, S = 0;
    const B = Number.isFinite(a.slideCacheMaxBytes) ? Math.max(0, a.slideCacheMaxBytes) : Ql, F = () => {
      for (; N > B && v.size > 1; ) {
        const I = v.keys().next().value, E = v.get(I);
        v.delete(I), N -= E.bytes, S += 1;
      }
    }, L = p.map((I, E) => ({
      index: E,
      path: I,
      width: y.width,
      height: y.height
    })), j = (I) => {
      if (I < 0 || I >= p.length)
        return Promise.reject(new Error(`getSlide(${I}) 越界：共 ${p.length} 页`));
      const E = v.get(I);
      if (E)
        return v.delete(I), v.set(I, E), E.promise;
      const Z = { promise: null, bytes: 0 };
      return Z.promise = Me(c, p[I], y, I, n, l).then((T) => (Z.bytes = Kl(T), N += Z.bytes, v.delete(I), v.set(I, Z), F(), T)), v.set(I, Z), Z.promise;
    }, g = () => {
      v.clear(), N = 0, c.dispose();
    }, P = () => ({
      partCache: c.stats(),
      slides: v.size,
      slideBytes: N,
      slideEvictions: S,
      slideCacheMaxBytes: B
    });
    return {
      size: y,
      theme: d,
      slides: L,
      slideCount: p.length,
      getSlide: j,
      readPart: w,
      defs: n,
      diagnostics: e,
      compat: s,
      dispose: g,
      resourceStats: P
    };
  }
  const A = [];
  for (let v = 0; v < p.length; v += 1)
    Cm("busy", `正在解析第 ${v + 1}/${p.length} 页`), A.push(await Me(c, p[v], y, v, n, l)), await rm();
  return { size: y, theme: d, slides: A, readPart: w, defs: n, diagnostics: e, compat: s, dispose: () => c.dispose(), resourceStats: () => ({ partCache: c.stats() }) };
}
let en = null;
function sm(t) {
  if (typeof t != "function")
    throw new Error("configureYield(fn): fn 必须是 () => Promise");
  en = t;
}
function Oc() {
  en = null;
}
function rm() {
  return en ? en() : typeof requestAnimationFrame == "function" ? new Promise((t) => requestAnimationFrame(t)) : Promise.resolve();
}
let Vt = null, sn = null;
function lm(t) {
  if (typeof t != "function")
    throw new Error("configureMeasureContext(factory): factory 必须是 () => CanvasRenderingContext2D");
  sn = t, Vt = null;
}
function qc() {
  sn = null, Vt = null;
}
function _s() {
  if (!Vt) {
    if (sn) {
      if (Vt = sn(), !Vt || typeof Vt.measureText != "function")
        throw new Error("configureMeasureContext(factory): factory 必须返回带 measureText 的 2d context");
      return Vt;
    }
    if (typeof document > "u")
      throw new Error(
        "ppt-sdk：当前环境没有 document 且未 configureMeasureContext() —— 文本度量无从进行，请注入度量端口（Worker 可用 OffscreenCanvas）"
      );
    xs(), Vt = document.createElement("canvas").getContext("2d");
  }
  return Vt;
}
function kt(t) {
  return String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}
function mm(t) {
  _s().font = `${t.italic ? "italic " : ""}${t.bold ? "700 " : "400 "}${t.fontSize}px ${t.fontFamily}`;
}
function Cs(t, a) {
  mm(a);
  const n = Array.from(t);
  return _s().measureText(t).width + Math.max(0, n.length - 1) * (a.letterSpacing || 0);
}
const je = 0.125 / 0.75;
function Dt(t, a) {
  const n = Cs(t, a);
  return Math.round(n / je) * je;
}
function _e(t, a) {
  const n = Array.from(t);
  let e = 0;
  for (let s = 0; s < n.length; s += 1)
    e += Dt(n[s], a) + (a.letterSpacing || 0);
  return e;
}
const cm = vt(es);
function Ce(t, a, n = cm) {
  for (const e of t || [])
    if (e.pos > a) return e.pos;
  return (Math.floor(a / n) + 1) * n;
}
const im = /[，。、．：；？！）］｝〉》」』】”’…～·%℃,.\uFF0E\uFF5E\)\]}]/, om = /[（［｛〈《「『【“‘(\[]/, fm = 0.75, dm = /[\u201C\u2018]/, xm = /\u2026/u;
function Ss(t, a, n = {}) {
  const e = (L = o.length === 0) => {
    const j = L && Number.isFinite(n.firstLineMaxWidth) ? n.firstLineMaxWidth : a;
    return Math.max(1, j);
  }, s = n.wrap !== !1, r = n.latinLineBreak === !0, l = n.hangingPunct !== !1, m = im, c = om, i = /[\x21-\x7E]/;
  let f = !0;
  const o = [];
  let x = [], d = 0, y = 0;
  const u = n.leadSpacesFolded !== !1;
  let p = [], w = 0, A = null;
  const b = () => {
    d = x.reduce((L, j) => L + j.width, 0);
  }, M = (L, j, g = {}) => {
    const P = Dt(L, j), I = x[x.length - 1];
    if (!g.forceNew && I && I.style === j)
      I.text += L, I.width += P + (j.letterSpacing || 0);
    else {
      const E = { text: L, style: j, width: P + (j.letterSpacing || 0) };
      g.startX != null && (E.x = g.startX), x.push(E);
    }
    b();
  }, v = () => {
    const L = x[x.length - 1];
    if (!L) return null;
    const j = Array.from(L.text);
    if (!j.length) return null;
    const g = j.pop(), P = Dt(g, L.style), I = j.length === 0;
    return L.width -= P + (L.style.letterSpacing || 0), L.text = j.join(""), I && x.pop(), b(), { character: g, style: L.style };
  }, N = () => x.reduce(
    (L, j) => L + Array.from(j.text).length,
    0
  ), S = () => {
    var j, g;
    const L = [];
    for (; x.length; ) {
      const P = x[x.length - 1], I = P.text.replace(/\s+$/u, "");
      if (I === P.text) break;
      const E = P.text.slice(I.length), Z = P.width - _e(I, P.style);
      L.unshift({
        text: E,
        style: P.style,
        width: Z,
        decorated: !!((j = P.style) != null && j.underline || (g = P.style) != null && g.strikeout),
        // 制表符段落：整段都是空白（`\t` 后跟带下划线的空格）时，`last.x` 是 tab 落点
        // 相对 textX 的偏移。留档时必须带上，否则下划线会从「可见文本右端」画起、
        // 丢掉 tab 跳过的距离（real-5 s6 段#1 就是它：本应 +480，实际丢成 0）。
        // 只整段空白时带：部分裁剪（trimmed 非空）时 .x 属于留在 segments 里的可见前缀。
        x: I ? void 0 : P.x
      }), P.width = _e(I, P.style), P.text = I, P.text || x.pop();
    }
    return b(), L;
  }, B = () => {
    const L = S();
    o.push({
      segments: x,
      width: d + y,
      leadingWidth: y,
      // ⭐ R47：绝大多数行为 null，别给每个段落挂一个空数组。
      leadingSpaces: p.length ? p : null,
      // 整行都没装饰就把留档丢掉，别给绝大多数段落挂一个空数组。
      trailingSpaces: L.some((j) => j.decorated) ? L : null,
      hungPunctAdvance: w
    }), w = 0, x = [], d = 0, y = 0, p = [], A = null;
  }, F = [];
  for (const L of t) {
    const j = L.style, g = j != null && j.quoteFontFamily ? { ...j, fontFamily: j.quoteFontFamily } : null, P = j != null && j.enclosedFontFamily ? { ...j, fontFamily: j.enclosedFontFamily } : null, I = j && ve.test(L.text) && ds.test(j.fontFamily || "") ? { ...j, fontFamily: ll(j.fontFamily) } : null;
    for (const E of Array.from(L.text))
      F.push({
        character: E,
        style: g && sl.test(E) ? g : P && rl.test(E) ? P : I && ve.test(E) ? I : j
      });
  }
  for (let L = 0; L < F.length; L += 1) {
    const { character: j, style: g } = F[L];
    if (j === `
`) {
      B();
      continue;
    }
    if (j === "	" && n.tabs) {
      const ot = o.length === 0 && n.firstLineIndent || 0, h = ot + y + (A ?? d);
      let H = 0;
      for (let R = L + 1; R < F.length; R += 1) {
        const $ = F[R];
        if ($.character === "	" || $.character === `
`) break;
        H += Dt($.character, $.style) + ($.style.letterSpacing || 0);
      }
      let z = Ce(n.tabs, h), k = z - ot;
      k + H > e() && x.length && (B(), o[o.length - 1].tabEnded = !0, z = Ce(n.tabs, 0), k = z), A = k - y;
      continue;
    }
    if (!x.length && /\s/u.test(j)) {
      const ot = Dt(j, g) + (g.letterSpacing || 0);
      y += ot, !u && j === " " && p.push({ advance: ot, fontSize: g.fontSize || 0 });
      continue;
    }
    const I = Dt(j, g) + (g.letterSpacing || 0), E = x.length ? x[x.length - 1].text.slice(-1) : "", Z = i.test(j), T = i.test(E), q = L + 1 < F.length && i.test(F[L + 1].character), D = dm.test(E) && Z && !T;
    if (s && x.length && Z && !T && q) {
      let ot = 0;
      for (let H = L; H < F.length; H += 1) {
        const z = F[H];
        if (!i.test(z.character)) break;
        ot += Dt(z.character, z.style) + (z.style.letterSpacing || 0);
      }
      const h = e();
      if (f = ot <= h, y + d + ot > h) {
        let H = !1;
        if (D && N() > 1) {
          const z = x[x.length - 1].style, k = Dt(E, z) + (z.letterSpacing || 0);
          if (ot + k <= h) {
            const R = v();
            R && (B(), M(R.character, R.style), H = !0);
          }
        }
        H || B();
      }
    }
    let C = I;
    if (s && x.length && /\s/u.test(j) && (g.underline || g.strikeout)) {
      let ot = 0;
      for (let h = L; h < F.length && /\s/u.test(F[h].character); h += 1)
        ot += Dt(F[h].character, F[h].style);
      ot > 0 && (C = ot);
    }
    const tt = x.length && y + d + C > e(), J = f && !(tt && f), dt = Z && T && !r && J, wt = m.test(j) && !xm.test(j), mt = c.test(E), pt = x.length ? x[x.length - 1] : null, V = mt && pt ? Dt(E, pt.style) + (pt.style.letterSpacing || 0) >= fm * (pt.style.fontSize || g.fontSize || 0) : !1, K = Z && T && !J, ht = (wt || mt) && !K;
    if (s && tt && !dt)
      if (l) {
        if (mt && !K && V) {
          if (N() > 1) {
            const ot = v();
            if (ot) {
              B(), M(ot.character, ot.style), M(j, g);
              continue;
            }
          }
        } else if ((!ht || mt && !V) && (B(), /\s/u.test(j)))
          continue;
      } else {
        if (ht && N() > 1) {
          const ot = v();
          if (ot) {
            B(), M(ot.character, ot.style), M(j, g);
            continue;
          }
        }
        if (!ht && (B(), /\s/u.test(j)))
          continue;
      }
    A != null ? (w = 0, M(j, g, { forceNew: !0, startX: A }), A = null) : (w = tt && l && wt && !K ? I : 0, M(j, g));
  }
  return (x.length || !o.length) && B(), o;
}
const ym = new Map(Object.entries({
  "arial|r": [0.073242, 0.105957],
  "arial|b": [0.10498, 0.105957],
  "arial unicode ms|r": [0.049805, 0.100098],
  "calibri|r": [0.06543, 0.113281],
  "calibri|b": [0.06543, 0.113281],
  "courier new|r": [0.041016, 0.23291],
  "courier new|b": [0.100098, 0.23291],
  "dengxian|r": [0.049805, 0.178223],
  // 等线
  "dengxian|b": [0.058105, 0.203613],
  "fangsong|r": [0.046875, 0.085938],
  // 仿宋
  "georgia|r": [0.046875, 0.089355],
  "georgia|b": [0.058594, 0.088379],
  "heiti sc|r": [0.02, 0.133],
  "heiti sc|b": [0.02, 0.133],
  "helvetica|r": [0.049316, 0.075684],
  "helvetica|b": [0.049316, 0.075684],
  "hiragino sans gb|r": [0.05, 0.075],
  "hiragino sans gb|b": [0.05, 0.075],
  "kaiti|r": [0.046875, 0.085938],
  // 楷体
  "microsoft yahei|r": [0.062988, 0.086914],
  "microsoft yahei|b": [0.062988, 0.19873],
  "nsimsun|r": [0.046875, 0.085938],
  "simhei|r": [0.046875, 0.085938],
  // 黑体（无独立粗体面，合成加粗不改 post）
  "simsun|r": [0.046875, 0.085938],
  // 宋体
  "songti sc|b": [0.02, 0.133],
  "songti sc|r": [0.02, 0.133],
  "sthupo|r": [0.02, 0.133],
  // 华文琥珀
  "stliti|r": [0.02, 0.133],
  // 华文隶书
  "stxingkai|r": [0.02, 0.133],
  // 华文行楷
  "stxinwei|r": [0.02, 0.133],
  // 华文新魏
  "stzhongsong|r": [0.02, 0.133],
  // 华文中宋
  "tahoma|r": [0.063477, 0.083008],
  "tahoma|b": [0.098145, 0.070312],
  "times new roman|r": [0.048828, 0.108887],
  "times new roman|b": [0.095215, 0.108887],
  "trebuchet ms|r": [0.062012, 0.127441],
  "trebuchet ms|b": [0.097656, 0.127441],
  "verdana|r": [0.058594, 0.087891],
  "verdana|b": [0.103027, 0.067871]
}));
function Se(t) {
  return String(t || "").split(",").map((a) => a.trim().replace(/^["']|["']$/g, "").toLowerCase()).filter(Boolean);
}
function hm(t) {
  const a = [
    ...Se(t == null ? void 0 : t.underlineFamily),
    ...Se(t == null ? void 0 : t.fontFamily)
  ];
  for (const n of a)
    for (const e of [`${n}|${t != null && t.bold ? "b" : "r"}`, `${n}|r`]) {
      const s = ym.get(e);
      if (s) return s;
    }
  return null;
}
const Ha = (t) => Number(Number(t).toFixed(3)), Tn = 0.75, Fe = 1 / Tn;
function Fs(t, a, n, e, s, r, l, m) {
  var x, d;
  const c = [];
  let i = n;
  for (let y = 0; y < t.segments.length; y += 1) {
    const u = t.segments[y], p = a[y], w = Array.from(u.text), A = r && r[y], b = A && A.length ? A[0] : i;
    let M;
    if (A && A.length) {
      const v = r[y + 1];
      M = v && v.length ? v[0] : A[A.length - 1] + Dt(w[w.length - 1] || " ", p) + (p.letterSpacing || 0);
    } else {
      const v = ((x = u.text.match(/\s/gu)) == null ? void 0 : x.length) || 0;
      M = b + u.width + l * v;
    }
    i = M, c.push({ x0: b, x1: M, style: p });
  }
  for (const y of t.trailingSpaces || []) {
    const u = y.x != null ? n + y.x : i, p = ((d = y.text.match(/\s/gu)) == null ? void 0 : d.length) || 0, w = u + y.width + l * p;
    i = w, y.decorated && c.push({ x0: u, x1: w, style: y.style });
  }
  const f = c.filter((y) => {
    var u;
    return (u = y.style) == null ? void 0 : u.underline;
  });
  if (!f.length) return { handled: !0, rects: "" };
  if (m) return { handled: !1, rects: "" };
  const o = [];
  for (const y of f) {
    const u = hm(y.style);
    if (!u) return { handled: !1, rects: "" };
    const p = y.style.fontSize * Tn, w = Math.max(1, Math.round(u[0] * p)) * Fe, A = Math.round(u[1] * p), b = Math.round((e - s) * Tn + A), M = s + b * Fe;
    o.push(
      `<rect x="${Ha(y.x0)}" y="${Ha(M)}" width="${Ha(Math.max(0, y.x1 - y.x0))}" height="${Ha(w)}" fill="${kt(y.style.color)}"/>`
    );
  }
  return { handled: !0, rects: o.join("") };
}
function Hn(t, a = !1) {
  const n = [
    t.underline && !a ? "underline" : "",
    t.strikeout ? "line-through" : ""
  ].filter(Boolean).join(" "), e = t.outline ? ` stroke="${kt(t.outline.color)}" stroke-width="${t.outline.width}" stroke-linejoin="round"` : "", s = t.kerningDisabled ? ' style="font-kerning:none"' : "";
  return `font-family="${kt(t.fontFamily)}" font-size="${t.fontSize}" font-weight="${t.bold ? 700 : 400}" font-style="${t.italic ? "italic" : "normal"}" text-decoration="${n || "none"}" letter-spacing="${t.letterSpacing || 0}" fill="${kt(t.color)}"${e}${s}`;
}
let Ya = !0;
const pm = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]);
function um(t) {
  if (!t) return !1;
  const a = t.trim();
  if (!a) return !1;
  if (a.startsWith("#") || a.startsWith("/") || a.startsWith("./") || a.startsWith("../"))
    return !0;
  const n = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(a);
  return n ? pm.has(n[1].toLowerCase() + ":") : !0;
}
function Es(t, a = t.style, n = null, e = !1, s = null) {
  let r = "";
  n && Array.from(t.text).length === n.length && (r = ` x="${n.map((i) => Number(i.toFixed(3))).join(" ")}"`);
  const l = s == null ? "" : ` y="${Number(s.toFixed(3))}"`, m = `<tspan${r}${l} ${Hn(a, e)}>${kt(t.text)}</tspan>`;
  if (!a.hyperlink || !Ya) return m;
  const c = kt(a.hyperlink);
  return um(a.hyperlink) ? `<a href="${c}" xlink:href="${c}" target="_blank" rel="noopener noreferrer" style="cursor:pointer">${m}</a>` : m;
}
const gm = /[\u1100-\u11ff\u2e80-\u303f\u3040-\u30ff\u3100-\u312f\u3130-\u318f\u31c0-\u31ef\u3400-\u4dbf\u4e00-\u9fff\ua960-\ua97f\uac00-\ud7af\uf900-\ufaff\ufe10-\ufe19\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/u;
function wm(t, a, n, e = 0) {
  const s = [];
  for (const w of t.segments) {
    const A = w.style, b = A.letterSpacing || 0;
    for (const M of Array.from(w.text))
      s.push({
        ch: M,
        // 用 Office 量化后的 advance：两端对齐要分摊的是
        // 「可用宽 − Office 眼里的自然宽」，Office 的自然宽就是量化后的字形宽
        // （见 measureOfficeGlyph 的说明与全量校验脚本）。用未量化的自然宽
        // 会让 δ 与 Office 有偏差，行内每个字的位置都会跟着飘。
        advance: Dt(M, A) + b,
        fontSize: A.fontSize || 0,
        wide: gm.test(M)
      });
  }
  if (s.length < 2) return null;
  const r = (t.leadingSpaces || []).map((w) => ({
    ch: " ",
    advance: w.advance,
    fontSize: w.fontSize,
    wide: !1
  })), l = r.length, m = r.reduce((w, A) => w + A.advance, 0);
  l && s.unshift(...r);
  const c = [];
  for (let w = 0; w < s.length - 1; w++)
    (s[w].wide || s[w + 1].wide) && c.push(w);
  if (!c.length) return null;
  const i = s.reduce((w, A) => w + A.advance, 0);
  let f = n + m - i + e;
  if (!(f > 0)) return null;
  const o = [];
  for (let w = 0; w < s.length - 1; w++)
    s[w].ch === " " && o.push(w);
  const x = new Array(s.length).fill(0);
  if (o.length) {
    const w = (b) => Math.max(0, 0.5 * s[b].fontSize - s[b].advance), A = o.slice().sort((b, M) => w(b) - w(M));
    for (let b = 0; b < A.length; b += 1) {
      const M = A[b], v = w(M), N = f / (A.length - b);
      if (N <= v) {
        for (let S = b; S < A.length; S += 1) x[A[S]] += N;
        f = 0;
        break;
      }
      x[M] += v, f -= v;
    }
  }
  if (f > 0) {
    const w = new Set(c);
    for (const b of o) w.add(b);
    const A = f / w.size;
    for (const b of w) x[b] += A;
  }
  const d = new Array(s.length).fill(0);
  d[0] = a - m;
  let y = d[0];
  for (let w = 0; w < s.length - 1; w++)
    y += s[w].advance + x[w], d[w + 1] = y;
  const u = [];
  let p = l;
  for (const w of t.segments) {
    const A = Array.from(w.text).length;
    u.push(d.slice(p, p + A)), p += A;
  }
  return u;
}
function Is(t, a, n, e) {
  if (!((a.align === "dist" || a.align === "thaiDist" || a.align === "just") && !t.lastLine && !t.tabEnded)) return { attrs: "", perSegmentX: null, wordSpacing: 0 };
  let r = 0;
  a.hangingPunct !== !1 && t.hungPunctAdvance > 0 && t.width > e - n && (r = t.hungPunctAdvance);
  const l = Math.max(1, e - n);
  if (a.align === "just") {
    const m = wm(t, n, l, r);
    if (m) return { attrs: "", perSegmentX: m, wordSpacing: 0 };
    const c = t.segments.reduce(
      (i, f) => {
        var o;
        return i + (((o = f.text.match(/\s/gu)) == null ? void 0 : o.length) || 0);
      },
      0
    );
    if (c > 0) {
      const i = Math.max(0, l + r - t.width) / c;
      return { attrs: ` word-spacing="${i}"`, perSegmentX: null, wordSpacing: i };
    }
  }
  return { attrs: ` textLength="${l + r}" lengthAdjust="spacing"`, perSegmentX: null, wordSpacing: 0 };
}
function Ds(t, a, n) {
  let e = n;
  return t.segments.forEach((s, r) => {
    if (s.x == null) return;
    e || (e = new Array(t.segments.length).fill(null));
    const l = [];
    let m = a + s.x;
    for (const c of Array.from(s.text))
      l.push(m), m += Dt(c, s.style) + (s.style.letterSpacing || 0);
    e[r] = l;
  }), e;
}
function Ts(t, a) {
  const n = t.segments.length ? t.segments.map((e) => e.style) : a.runs.map((e) => e.style);
  return Math.max(1, ...n.map((e) => (e == null ? void 0 : e.fontSize) || 1));
}
const Am = new Map(Object.entries({
  stxingkai: 1.091,
  // 华文行楷
  sthupo: 1.033,
  // 华文琥珀
  stliti: 1.059,
  // 华文隶书
  stxinwei: 1.036,
  // 华文新魏
  stzhongs: 1.325,
  // 华文中宋
  malgun: 1.0625
  // 맑은 고딕
}));
function bm(t) {
  for (const a of String((t == null ? void 0 : t.fontFamily) || "").split(",")) {
    const n = a.trim().replace(/^["']|["']$/g, "").toLowerCase(), e = Am.get(n);
    if (e) return e;
  }
  return 1;
}
const vm = [
  [4352, 4447],
  [11904, 42191],
  [43360, 43391],
  [44032, 55203],
  [63744, 64255],
  [65040, 65049],
  [65072, 65135],
  [65280, 65376],
  [65504, 65510],
  [127488, 127743],
  [131072, 262141]
];
function Lm(t) {
  const a = t.codePointAt(0);
  return vm.some(([n, e]) => a >= n && a <= e);
}
function Rm(t, a) {
  const n = ((a == null ? void 0 : a.fontSize) || 0) * bm(a);
  return Lm(t) ? n : Math.min(n, Dt(t, a));
}
function Mm(t) {
  const a = t.text, n = t.x + a.insetLeft, e = t.x + t.width - a.insetRight, s = t.y + a.insetTop, r = t.y + t.height - a.insetBottom, l = Math.max(1, r - s), m = a.paragraphs.flatMap((d) => {
    const y = [];
    d.bullet && y.push({ character: d.bullet, style: d.runs[0].style });
    for (const b of d.runs)
      for (const M of Array.from(b.text))
        y.push({ character: M, style: b.style, lineBreak: M === `
` });
    const u = [];
    let p = [], w = 0;
    const A = () => {
      p.length && (u.push({
        paragraph: d,
        units: p,
        width: Math.max(1, ...p.map((b) => b.style.fontSize)),
        extent: w
      }), p = [], w = 0);
    };
    for (const b of y) {
      if (b.lineBreak) {
        A();
        continue;
      }
      const M = Rm(b.character, b.style), v = p.length && p.at(-1).style.letterSpacing || 0;
      p.length && w + v + M / 2 > l && A(), w += (p.length && p.at(-1).style.letterSpacing || 0) + M, p.push({ ...b, advance: M });
    }
    return A(), u.forEach((b, M) => {
      b.lastColumn = M === u.length - 1, b.pitch = zn(b.width, d.lineSpacing);
    }), u;
  }), c = m.reduce((d, y, u) => d + (u < m.length - 1 ? y.pitch : y.width), 0);
  let i = e;
  a.anchor === "ctr" && (i = n + (Math.max(1, e - n) + c) / 2), a.anchor === "b" && (i = n + c);
  const f = a.vertical === "vert270", o = f ? [...m].reverse() : m, x = [];
  for (const d of o) {
    const y = i - d.width / 2;
    let u = s + d.paragraph.spaceBefore;
    const p = Math.max(0, l - d.extent - d.paragraph.spaceBefore - d.paragraph.spaceAfter);
    d.paragraph.align === "ctr" && (u += p / 2), d.paragraph.align === "r" && (u += p);
    for (const w of d.units) {
      const A = u + w.style.fontSize / 2;
      x.push(
        `<text xml:space="preserve" x="${y}" y="${A}" text-anchor="middle" dominant-baseline="central" ${Hn(w.style)}>${kt(w.character)}</text>`
      ), u += w.advance + (w.style.letterSpacing || 0);
    }
    i += (f ? 1 : -1) * d.pitch;
  }
  return x.join("");
}
function $m(t, a) {
  const n = t.segments.length ? t.segments.map((s) => s.style) : a.runs.map((s) => s.style);
  let e = 0;
  for (const s of n) {
    const r = (s == null ? void 0 : s.fontSize) || t.maxFontSize;
    e = Math.max(e, r * En(s == null ? void 0 : s.fontFamily)[1]);
  }
  return e || t.maxFontSize * En(null)[1];
}
function km(t, a) {
  if (!t.text) return "";
  const n = t.text;
  if (n.vertical && n.vertical !== "horz") return Mm(t);
  const e = Math.max(1, t.height - n.insetTop - n.insetBottom), s = [];
  let r = 0;
  n.paragraphs.forEach((d, y) => {
    const u = t.x + n.insetLeft + d.marginLeft, p = t.x + t.width - n.insetRight, w = Math.max(1, t.width - d.marginLeft), A = u + (d.bullet ? 0 : d.indent);
    typeof window < "u" && window.__pptSdkTraceWidth && (window.__pptSdkTraceWidthLog || (window.__pptSdkTraceWidthLog = [])).push({
      elemX: t.x,
      elemW: t.width,
      insetLeft: n.insetLeft,
      insetRight: n.insetRight,
      marginLeft: d.marginLeft,
      indent: d.indent,
      startX: u,
      rightX: p,
      maxWidth: w,
      firstLineMaxWidth: Math.max(1, p - A),
      text: d.runs.map((B) => B.text).join("").slice(0, 28)
    });
    const b = d.runs.map((B) => B.text).join(""), M = t.width > 400 && b.length <= 30 && /[：:]/u.test(b) && (b.match(/[\\u3400-\\u9fff]/gu) || []).length <= 10, v = Ss(d.runs, w, {
      wrap: M ? !1 : n.wrap,
      latinLineBreak: d.latinLineBreak,
      eastAsianLineBreak: d.eastAsianLineBreak,
      hangingPunct: d.hangingPunct,
      firstLineMaxWidth: Math.max(1, w - (d.bullet ? 0 : d.indent)),
      tabs: d.tabs,
      firstLineIndent: d.bullet ? 0 : d.indent,
      // ⭐ R47：行首半角空格「折进缩进」还是「当真字形排入」，取决于段落**自身**
      // 有没有声明 `indent` —— 见 wrapStyledRuns 里的判据与 r52-real410312/REPORT.md §#106。
      leadSpacesFolded: d.indentDeclared === !0
    }).map((B, F, L) => {
      const j = Ts(B, d), g = zn(j, d.lineSpacing);
      return {
        ...B,
        firstLine: F === 0,
        lastLine: F === L.length - 1,
        maxFontSize: j,
        height: g
      };
    }), N = y === 0 ? 0 : d.spaceBefore, S = d.spaceBefore + v.reduce((B, F) => B + F.height, 0) + d.spaceAfter;
    s.push({ paragraph: d, paragraphIndex: y, rows: v, startX: u, rightX: p, height: S, advanceBefore: N }), r += S;
  });
  const l = [...s].reverse().find((d) => d.rows.length);
  let m = r;
  if (l) {
    const d = l.rows[l.rows.length - 1], y = hs(l.paragraph.lineSpacing);
    y !== null && y > 1 && (m -= d.height - (0.9 * y * d.maxFontSize + $m(d, l.paragraph)));
  }
  const c = n.autoFit === "shape" ? 0 : e - m;
  let i = t.y + n.insetTop;
  n.anchor === "ctr" && (i += c / 2), n.anchor === "b" && (i += c);
  const f = i, o = [];
  let x = 0;
  for (const d of s) {
    const { paragraph: y, paragraphIndex: u, rows: p, startX: w, rightX: A, advanceBefore: b } = d, M = [];
    i += b;
    for (const v of p) {
      const N = i + wl(v, y), S = w + (v.firstLine && !y.bullet ? y.indent : 0);
      let B = S;
      if (y.align === "ctr") {
        const F = x + (A - S - v.width) / 2;
        B = S + F, F < x && (x = F);
      }
      if (y.align === "r" && (B = A - v.width), v.firstLine && y.bullet) {
        const F = y.runs[0].style, L = w + y.indent;
        M.push(
          `<text xml:space="preserve" x="${L}" y="${N}" ${Hn(F)}>${kt(y.bullet)}</text>`
        );
      }
      {
        const F = B + v.leadingWidth, L = Is(
          v,
          y,
          S + v.leadingWidth,
          A
        ), j = Ds(v, F, L.perSegmentX), g = v.segments.map((q) => q.style), P = Fs(
          v,
          g,
          F,
          N,
          f,
          j,
          L.wordSpacing,
          /textLength/.test(L.attrs)
        );
        let I = 0;
        const E = v.segments.map((q, D) => {
          var Q;
          const C = ((Q = q.style) == null ? void 0 : Q.baselineShift) || 0, tt = C === I ? null : N + C;
          return I = C, Es(
            q,
            void 0,
            (j == null ? void 0 : j[D]) || null,
            P.handled,
            tt
          );
        }).join(""), Z = `<text xml:space="preserve" x="${F}" y="${N}"${L.attrs}>${E}</text>`;
        M.push(`${P.rects}${Z}`);
        const T = g.find((q) => q == null ? void 0 : q.reflection);
        if (T) {
          const q = T.reflection, D = q.lengthEm * T.fontSize, C = q.blurPx, tt = {
            x: F - C * 3 - 2,
            y: N - C * 3 - 2,
            width: v.width + C * 6 + 4,
            height: D + C * 6 + 4
          }, Q = $r(a, q, T.fontSize, N, tt), J = `<text transform="translate(0 ${(2 * N).toFixed(3)}) scale(1 -1)" xml:space="preserve" x="${F}" y="${N}"${L.attrs}>${E}</text>`;
          M.push(
            `<g mask="url(#${Q})" filter="url(#reflBlur-${Q})">${J}</g>`
          );
        }
      }
      i += v.height;
    }
    i += y.spaceAfter, o.push(`<g data-text-paragraph="${u}">${M.join("")}</g>`);
  }
  return o.join("");
}
function Bs(t, a, n = 0) {
  if (!t.text) return null;
  const e = t.text, s = { left: t.marL, right: t.marR, top: t.marT, bottom: t.marB }, r = [];
  let l = 0;
  for (const c of e.paragraphs) {
    const i = n + s.left + c.marL, f = n + a - s.right, o = Math.max(1, f - i), x = i + (c.bullet ? 0 : c.indent), d = Ss(c.runs, o, {
      wrap: e.wrap,
      latinLineBreak: c.latinLineBreak,
      eastAsianLineBreak: c.eastAsianLineBreak,
      hangingPunct: c.hangingPunct,
      firstLineMaxWidth: Math.max(1, f - x),
      tabs: c.tabs,
      firstLineIndent: c.bullet ? 0 : c.indent,
      // ⭐ R47：同上（表格 cell 走同一判据）。
      leadSpacesFolded: c.indentDeclared === !0
    }).map((y, u, p) => {
      const w = Ts(y, c), A = zn(w, c.lineSpacing);
      let b = 0;
      const M = y.segments.length ? y.segments.map((B) => B.style) : c.runs.map((B) => B.style);
      for (const B of M) {
        const F = (B == null ? void 0 : B.fontSize) || w;
        b = Math.max(b, F * nn(B == null ? void 0 : B.fontFamily));
      }
      b || (b = w * nn(null));
      const v = hs(c.lineSpacing), N = v === null ? A : v > 1 ? 0.9 * v * w + b : Math.max(A, 0.9 * v * w + b), S = N - b;
      return {
        ...y,
        firstLine: u === 0,
        lastLine: u === p.length - 1,
        maxFontSize: w,
        baseline: S,
        endHeight: N,
        height: A
      };
    });
    r.push({ paragraph: c, rows: d, startX: i, rightX: f, height: 0 });
  }
  const m = [...r].reverse().find((c) => c.rows.length);
  m && (m.rows[m.rows.length - 1].height = m.rows[m.rows.length - 1].endHeight);
  for (const c of r)
    c.height = c.paragraph.spaceBefore + c.rows.reduce((i, f) => i + f.height, 0) + c.paragraph.spaceAfter, l += c.height;
  return { text: e, cellPadding: s, layouts: r, totalHeight: l };
}
function jm(t, a, n, e, s) {
  const r = Bs(t, e, a);
  if (!r) return "";
  const { text: l, cellPadding: m, layouts: c, totalHeight: i } = r, f = Math.max(1, s - m.top - m.bottom), o = t.anchor || l.anchor || "t";
  let x = n + m.top;
  o === "ctr" && (x += Math.max(0, (f - i) / 2)), o === "b" && (x += Math.max(0, f - i));
  const d = x, y = [];
  let u = 0;
  for (const p of c) {
    const { paragraph: w, rows: A, startX: b, rightX: M } = p;
    x += w.spaceBefore;
    for (const v of A) {
      const N = x + v.baseline, S = b + (v.firstLine && !w.bullet ? w.indent : 0);
      let B = S;
      if (w.align === "ctr") {
        const T = u + (M - S - v.width) / 2;
        B = S + T, T < u && (u = T);
      }
      w.align === "r" && (B = M - v.width);
      const F = t.styleOverride, L = Is(
        v,
        w,
        S + v.leadingWidth,
        M
      ), j = v.segments.map((T) => F ? { ...T.style, color: F.color || T.style.color, bold: F.bold || T.style.bold } : T.style), g = B + v.leadingWidth, P = Ds(v, g, L.perSegmentX), I = Fs(
        v,
        j,
        g,
        N,
        d,
        P,
        L.wordSpacing,
        /textLength/.test(L.attrs)
      );
      let E = 0;
      const Z = v.segments.map((T, q) => {
        var tt;
        const D = ((tt = T.style || j[q]) == null ? void 0 : tt.baselineShift) || 0, C = D === E ? null : N + D;
        return E = D, Es(
          T,
          j[q],
          (P == null ? void 0 : P[q]) || null,
          I.handled,
          C
        );
      }).join("");
      y.push(`${I.rects}<text xml:space="preserve" x="${g}" y="${N}"${L.attrs}>${Z}</text>`), x += v.height;
    }
    x += w.spaceAfter;
  }
  return y.join("");
}
function _m(t) {
  const { x: a, y: n, width: e, height: s, table: r } = t, { columnWidths: l, rows: m } = r, c = l.slice(), i = m.reduce((S, B) => S + Math.max(0, B.height), 0), o = m.map((S) => {
    let B = S.height;
    for (const F of S.cells) {
      if (F.hMerge || F.vMerge) continue;
      const L = F.gridSpan || 1;
      let j = 0;
      for (let P = 0; P < L && F.col + P < c.length; P++)
        j += c[F.col + P];
      const g = Bs(F, j);
      if (g) {
        const P = g.cellPadding.top + g.cellPadding.bottom;
        B = Math.max(B, P + g.totalHeight);
      }
    }
    return { naturalHeight: B };
  }).map((S) => S.naturalHeight), x = o.reduce((S, B) => S + B, 0), d = s - x, y = o.map((S, B) => S > m[B].height + 1e-6), u = y.filter(Boolean).length, p = o.map((S, B) => {
    let F;
    return i > 0 && u > 0 && u < o.length ? F = y[B] ? 1 / u : 0 : i > 0 && u === 0 && d > 0 ? F = 0 : F = i > 0 ? m[B].height / i : 1 / Math.max(1, m.length), Math.max(m[B].height || 0, S + d * F);
  }), w = [], A = [];
  let b = n;
  const M = /* @__PURE__ */ new Set(), v = (S, B, F, L, j) => {
    const g = `${S}|${B}|${F}|${L}|${j.color}|${j.width}`;
    M.has(g) || (M.add(g), A.push(
      `<line x1="${S}" y1="${B}" x2="${F}" y2="${L}" stroke="${j.color}" stroke-width="${j.width}"/>`
    ));
  }, N = [a];
  for (const S of c) N.push(N[N.length - 1] + S);
  for (const [S, B] of m.entries()) {
    const F = p[S];
    for (const L of B.cells) {
      if (L.hMerge || L.vMerge) continue;
      const j = L.gridSpan || 1, g = L.rowSpan || 1;
      let P = 0;
      for (let D = 0; D < j && L.col + D < c.length; D++)
        P += c[L.col + D];
      const I = N[L.col] ?? N[N.length - 1], E = N[L.col + j] ?? N[N.length - 1];
      let Z = F;
      if (g > 1) {
        Z = 0;
        for (let D = 0; D < g && S + D < p.length; D++)
          Z += p[S + D];
      }
      const T = L.fill || "none", q = L.borders;
      q ? (w.push(
        `<rect x="${I}" y="${b}" width="${P}" height="${Z}" fill="${kt(T)}"/>`
      ), q.top && v(I, b, I + P, b, q.top), q.bottom && v(I, b + Z, I + P, b + Z, q.bottom), q.left && v(I, b, I, b + Z, q.left), q.right && v(E, b, E, b + Z, q.right)) : w.push(
        `<rect x="${I}" y="${b}" width="${P}" height="${Z}" fill="${kt(T)}" stroke="#8f8f8f" stroke-width="0.7"/>`
      ), w.push(jm(L, I, b, P, Z));
    }
    b += F;
  }
  return `<g${Ut(t)}>${w.join("")}${A.join("")}</g>`;
}
function Ee(t, a) {
  const n = String(t).replace("#", "");
  return /^[0-9a-fA-F]{6}$/.test(n) ? ws(n, [["tint", Math.round((1 - a) * 1e5)]]) : t;
}
function Ps(t, a) {
  if (t.type === "group") {
    const n = t.elements.map((e) => Ps(e, a)).join("");
    return `<g${Ut(t)}${Ht(t)}>${n}</g>`;
  }
  if (t.type === "shape") return Er(t, a);
  if (t.type === "line") {
    const n = t.x, e = t.y, s = t.x + t.width, r = t.y + t.height, l = yr(t.line, t.spid || "line"), m = l.attributes ? ` ${l.attributes}` : "", c = xr(t.line), i = Math.hypot(t.width, t.height) || 1, f = t.width / i, o = t.height / i, x = n + f * c.start, d = e + o * c.start, y = s - f * c.end, u = r - o * c.end;
    let p;
    if (t.preset === "bentConnector2" || t.preset === "bentConnector3") {
      const w = t.preset === "bentConnector2" ? 1 : 2;
      p = `<path d="${jn(n, e, t.width, t.height, w, _n(t.width, t.height), c.end)}" fill="none" ${Cn(t.line)}${m}/>`;
    } else
      p = `<line x1="${x}" y1="${d}" x2="${y}" y2="${u}" ${Cn(t.line)}${m}/>`;
    return `<g${Ut(t)}${Ht(t)}>${l.defs}${p}</g>`;
  }
  if (t.type === "image") {
    const n = t.lumBrightness != null && t.lumBrightness !== 1 ? Ar(a, t.lumBrightness) : null, e = n ? ` filter="url(#${n})"` : t.duotone ? ` filter="url(#${wr(a, t.duotone)})"` : "", s = t.opacity < 0.999 ? ` opacity="${t.opacity}"` : "", r = t.backgroundFill && t.backgroundFill !== "none" ? `<rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" fill="${kt(t.backgroundFill)}"/>` : "";
    if (t.geometryPath || t.crop) {
      const l = t.crop || { left: 0, top: 0, right: 0, bottom: 0 }, m = Math.max(1e-3, 1 - l.left - l.right), c = Math.max(1e-3, 1 - l.top - l.bottom), i = t.x - t.width * l.left / m, f = t.y - t.height * l.top / c, o = t.width / m, x = t.height / c, d = t.geometryPath ? `<path d="${t.geometryPath}" transform="translate(${t.x} ${t.y})"/>` : `<rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}"/>`, y = `crop-${t.sourceLevel || "slide"}-${t.spid || "image"}`;
      return `<g${Ut(t)}${Ht(t)}><defs><clipPath id="${kt(y)}">${d}</clipPath></defs>${r}<image x="${i}" y="${f}" width="${o}" height="${x}" href="${t.src}" preserveAspectRatio="none" clip-path="url(#${kt(y)})"${e}${s}/></g>`;
    }
    return r ? `<g${Ut(t)}${Ht(t)}>${r}<image x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" href="${t.src}" preserveAspectRatio="none"${e}${s}/></g>` : `<image${Ut(t)} x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" href="${t.src}" preserveAspectRatio="none"${e}${s}${Ht(t)}/>`;
  }
  return t.type === "table" ? _m(t) : t.type === "chart" ? tr(t) : t.type === "unsupported" ? t.hideFallback ? `<g${Ut(t)}${Ht(t)} data-unsupported="${kt(t.label || "Graphic")}" aria-hidden="true"></g>` : `<g${Ut(t)}${Ht(t)}><rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" rx="6" fill="#f7f3e8" stroke="#b28a36" stroke-width="1" stroke-dasharray="7 5"/><text x="${t.x + t.width / 2}" y="${t.y + t.height / 2}" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="${Math.max(12, Math.min(24, t.height / 4))}" fill="#806324">${kt(t.label)}</text></g>` : "";
}
function Bn(t, a, n = {}) {
  var c, i, f;
  xs();
  const e = Ya;
  Ya = n.hyperlinks !== !1;
  const s = t.elements.map((o) => Ps(o, a)).join(""), r = Lr(a) + Mr(a) + kr(a) + br(a);
  let l;
  if (((c = t.background) == null ? void 0 : c.type) === "image")
    l = `<image width="${t.width}" height="${t.height}" href="${t.background.value}" preserveAspectRatio="xMidYMid slice"/>`;
  else if (((i = t.background) == null ? void 0 : i.type) === "gradient")
    l = `<rect width="100%" height="100%" fill="${kt(t.background.value)}"/>`;
  else {
    const o = ((f = t.background) == null ? void 0 : f.value) || "#ffffff";
    l = `<rect width="100%" height="100%" fill="${kt(o)}"/>`;
  }
  const m = `<svg xmlns="${Nr}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${t.width} ${t.height}" width="${t.width}" height="${t.height}" role="img" aria-label="Slide ${t.index + 1}">${r}${l}${s}</svg>`;
  return Ya = e, m;
}
let Pn = null;
function Zc(t) {
  Pn = t;
}
function Cm(t, a) {
  Pn && Pn(t, a);
}
const Nn = 1, Sm = "Worker 里没有 DOMParser：请用 createWorkerHost({ installEnvironment }) 注入可移植 XML 解析端口（如 @xmldom/xmldom 的 DOMParser）";
function zc({ installEnvironment: t } = {}) {
  if (typeof self > "u" || typeof self.postMessage != "function")
    throw new Error("createWorkerHost()：只能在 Worker 里调用（需要 self 与 self.postMessage）");
  t && t({
    configureXmlParser: zr,
    configureMeasureContext: lm,
    configureYield: sm,
    configureAssets: Or,
    createAssetResolver: ns,
    configurePdfJs: _0,
    // 诊断用（只读）：内嵌 PDF 走的是注入实例还是 vendor、workerSrc 有没有配。
    pdfJsSource: Ve,
    pdfJsWorkerSrc: Ye
  });
  const a = /* @__PURE__ */ new Map();
  let n = 1;
  const e = { bytesIn: 0, bytesOut: 0, opens: 0, renders: 0, parseMs: 0, renderMs: 0 }, s = new TextEncoder(), r = (m) => {
    const c = a.get(m);
    if (!c)
      throw new Error(`docId=${m} 不存在（已 dispose 或从未 open）—— 当前打开的文档：${[...a.keys()].join(",") || "无"}`);
    return c;
  };
  async function l(m) {
    var c, i, f, o;
    switch (m.type) {
      case "open": {
        const x = m.buffer;
        if (!(x instanceof ArrayBuffer))
          throw new Error(`open：buffer 必须是 ArrayBuffer，收到 ${Object.prototype.toString.call(x)}`);
        if (typeof DOMParser > "u" && !t)
          throw new Error(Sm);
        const d = performance.now(), y = await js({ arrayBuffer: async () => x }, m.options || {}), u = performance.now() - d, p = n++;
        return a.set(p, { deck: y }), e.bytesIn += x.byteLength, e.opens += 1, e.parseMs += u, {
          type: "opened",
          docId: p,
          slideCount: y.slideCount ?? y.slides.length,
          size: y.size,
          parseMs: +u.toFixed(1)
        };
      }
      case "render": {
        const x = r(m.docId), d = m.index, y = x.deck.slides.length;
        if (!Number.isInteger(d) || d < 0 || d >= y)
          throw new Error(`render：index=${d} 越界（共 ${y} 页）`);
        const u = performance.now(), p = Bn(x.deck.slides[d], x.deck.defs);
        return e.renderMs += performance.now() - u, e.renders += 1, e.bytesOut += s.encode(p).length, { type: "rendered", docId: m.docId, index: d, svg: p };
      }
      case "stats": {
        const x = m.docId == null ? null : ((i = (c = r(m.docId).deck).resourceStats) == null ? void 0 : i.call(c)) ?? null;
        return {
          type: "stats",
          docId: m.docId ?? null,
          docs: a.size,
          ledger: e,
          docStats: x,
          // E0 前提靠它断言：Worker 里必须**真的**没有 DOM，否则测的是假环境
          environment: {
            document: typeof document,
            DOMParser: typeof DOMParser,
            OffscreenCanvas: typeof OffscreenCanvas
          }
        };
      }
      case "dispose":
        return (o = (f = r(m.docId).deck).dispose) == null || o.call(f), a.delete(m.docId), { type: "disposed", docId: m.docId, disposed: !0 };
      default:
        throw new Error(
          `未知消息类型 ${JSON.stringify(m.type)} —— 协议见 src/worker/host.js（支持 open / render / stats / dispose）`
        );
    }
  }
  return self.onmessage = async (m) => {
    const c = m.data || {}, { id: i } = c;
    try {
      if (c.version !== Nn)
        throw new Error(
          `协议版本不符：worker=${Nn} 消息=${JSON.stringify(c.version)} —— worker bundle 与 SDK 版本要一起升`
        );
      const f = await l(c);
      self.postMessage({ id: i, ...f });
    } catch (f) {
      self.postMessage({
        id: i,
        type: "error",
        docId: c.docId ?? null,
        message: String(f && f.message ? f.message : f)
      });
    }
  }, { docs: () => a.size, ledger: e };
}
const Fm = (t) => t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer;
function Hc({ url: t, worker: a, workerOptions: n } = {}) {
  const e = a || (t ? new Worker(t, { type: "module", ...n || {} }) : null);
  if (!e)
    throw new Error('createWorkerClient({ url | worker })：必须给 url 或已构造好的 worker（ESM worker 需 type:"module"）');
  const s = /* @__PURE__ */ new Map();
  let r = 1;
  const l = { toWorker: 0, fromWorker: 0, requests: 0, errors: 0 }, m = [], c = new TextEncoder();
  e.onmessage = (f) => {
    const o = f.data || {}, x = s.get(o.id);
    if (!x) {
      m.push(`未识别的响应 id=${JSON.stringify(o.id)} type=${JSON.stringify(o.type)}`);
      return;
    }
    s.delete(o.id), o.type === "rendered" && (l.fromWorker += c.encode(o.svg || "").length), o.type === "error" && (l.errors += 1), o.type === "error" ? x.reject(new Error(o.message || "Worker 返回未知错误")) : x.resolve(o);
  }, e.onerror = (f) => {
    const o = String(f && f.message || "worker error");
    for (const [, x] of s) x.reject(new Error(`Worker 失败：${o}`));
    s.clear();
  };
  function i(f, o = {}, x = 0) {
    const d = r++;
    return l.requests += 1, l.toWorker += x, new Promise((y, u) => {
      s.set(d, { resolve: y, reject: u }), e.postMessage({ id: d, type: f, version: Nn, ...o });
    });
  }
  return {
    /** 打开一个 deck。input 可以是 File / Blob / ArrayBuffer。 */
    async open(f, o = {}) {
      const x = Fm(f) ? f : await f.arrayBuffer(), d = await i("open", { buffer: x, options: o }, x.byteLength);
      return { docId: d.docId, slideCount: d.slideCount, size: d.size, parseMs: d.parseMs };
    },
    /** 渲染指定页，返回 SVG 字符串（与主线程 renderSlideSvg 逐字节相同，见门禁 E2）。 */
    async renderSlide(f, o) {
      return (await i("render", { docId: f, index: o })).svg;
    },
    /** 账目快照：docs=Worker 里还开着的文档数，ledger=Worker 侧传输/耗时账目。 */
    async stats(f = null) {
      return i("stats", { docId: f });
    },
    async dispose(f) {
      return i("dispose", { docId: f });
    },
    /** 终止 Worker。调用后所有方法都会 reject（pending 被清空并失败）。 */
    close() {
      for (const [, f] of s) f.reject(new Error("Worker 已关闭"));
      s.clear(), e.terminate();
    },
    /** 主线程侧传输字节账目（与 Worker 侧 ledger 互为对照）。 */
    bytes() {
      return { ...l };
    },
    protocolErrors: m,
    request: i
  };
}
const Un = 5e3, Em = 5e3, Im = 10, Ns = /* @__PURE__ */ new Set(["entr", "exit"]);
function Os(t, a, n, e) {
  const s = (l, m, c) => {
    const i = 1 - l;
    return 3 * i * i * l * m + 3 * i * l * l * c + l * l * l;
  }, r = (l, m, c) => {
    const i = 1 - l;
    return 3 * i * i * m + 6 * i * l * (c - m) + 3 * l * l * (1 - c);
  };
  return (l) => {
    if (!(l > 0)) return 0;
    if (!(l < 1)) return 1;
    let m = l;
    for (let c = 0; c < 8; c += 1) {
      const i = s(m, t, n) - l;
      if (Math.abs(i) < 1e-7) break;
      const f = r(m, t, n);
      if (Math.abs(f) < 1e-7) break;
      m -= i / f;
    }
    return s(Math.min(1, Math.max(0, m)), a, e);
  };
}
const rn = Os(0, 0, 0.58, 1), On = Os(0.42, 0, 1, 1), aa = (t) => `${(t * 100).toFixed(4)}%`, Dm = {
  left: (t) => `inset(0 0 0 ${aa(t)})`,
  right: (t) => `inset(0 ${aa(t)} 0 0)`,
  up: (t) => `inset(${aa(t)} 0 0 0)`,
  down: (t) => `inset(0 0 ${aa(t)} 0)`
}, Tm = { left: "right", right: "left", up: "down", down: "up" };
function ln(t, a, n = !0) {
  const e = String(t || ""), s = 1 - Math.min(1, Math.max(0, a));
  if (!e || e.includes("fade")) return null;
  if (e.startsWith("blinds")) return `inset(0 ${aa(0.5 * s)} 0 ${aa(0.5 * s)})`;
  if (e.startsWith("wipe(")) {
    const r = e.slice(5, -1), l = n && Tm[r] || r, m = Dm[l];
    if (m) return m(s);
  }
  return null;
}
const Yt = 8, qs = /^randombars?\((horizontal|vertical)\)/;
function Zs(t) {
  return qs.test(String(t || "").trim().toLowerCase());
}
function Bm(t) {
  const a = String(t ?? "");
  let n = 2166136261;
  for (let e = 0; e < a.length; e += 1)
    n ^= a.charCodeAt(e), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Pm(t) {
  const a = Array.from({ length: Yt }, (s, r) => r);
  let n = Bm(t) || 1;
  const e = () => {
    n = n + 1831565813 >>> 0;
    let s = n;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296;
  };
  for (let s = a.length - 1; s > 0; s -= 1) {
    const r = Math.floor(e() * (s + 1));
    [a[s], a[r]] = [a[r], a[s]];
  }
  return a;
}
function zs(t, a, n) {
  const s = String(t || "").trim().toLowerCase().match(qs);
  if (!s) return null;
  const r = Math.round(Math.min(1, Math.max(0, a)) * Yt);
  if (r >= Yt) return null;
  const l = s[1] === "vertical" ? "to right" : "to bottom", m = new Set(Pm(n ?? "").slice(0, Math.max(0, r))), c = [];
  for (let i = 0; i < Yt; i += 1) {
    const f = m.has(i) ? "#000" : "transparent";
    c.push(`${f} ${aa(i / Yt)} ${aa((i + 1) / Yt)}`);
  }
  return `linear-gradient(${l}, ${c.join(", ")})`;
}
function na(t) {
  return Math.max(1, Math.min(Un, Number(t == null ? void 0 : t.duration) || 500));
}
const Nm = 3e4, Om = 1e4;
function mn(t) {
  const a = String(t || "");
  return a ? a.match(
    /\s*(?:[\p{Script=Han}\u3000-\u303F\uFF00-\uFFEF]|[A-Za-z0-9]+(?:[^\s\p{Script=Han}A-Za-z0-9]+)?|[^\s])\s*/gu
  ) || [a] : [];
}
function Wn(t) {
  var a;
  return Math.max(1, Math.floor(Number((a = t == null ? void 0 : t.iterate) == null ? void 0 : a.unitCount) || 1));
}
function Ba(t) {
  var e, s;
  const a = Number((e = t == null ? void 0 : t.iterate) == null ? void 0 : e.intervalMs);
  return Number.isFinite(a) && a > 0 ? Math.min(Om, a) : Math.max(0, Math.min(1, Number((s = t == null ? void 0 : t.iterate) == null ? void 0 : s.intervalRatio) || 0)) * na(t);
}
function Ca(t) {
  return !!(t != null && t.iterate) && Ba(t) > 0;
}
function da(t) {
  const a = na(t);
  if (!Ca(t)) return a * 1;
  const n = a + (Wn(t) - 1) * Ba(t);
  return Math.min(Nm, Math.max(a, n));
}
function Hs(t, a, n) {
  if (n !== 1 / 0 && !Number.isFinite(n)) return 0;
  const e = na(t), s = Math.max(0, Math.floor(Number(a) || 0)) * Ba(t);
  if (n === 1 / 0) return 1;
  const r = (n - s) / e;
  return r > 0 ? r >= 1 ? 1 : t.presetClass === "exit" ? 1 - On(r) : rn(r) : 0;
}
function Sa(t) {
  const a = t == null ? void 0 : t.path;
  return a && Array.isArray(a.points) && a.points.length >= 2 ? a : null;
}
function Us(t, a = 0, n = 0) {
  const e = Math.min(1, Math.max(0, Number(t) || 0));
  let s = Math.min(1, Math.max(0, Number(a) || 0)), r = Math.min(1, Math.max(0, Number(n) || 0));
  if (s + r > 1) {
    const m = 1 / (s + r);
    s *= m, r *= m;
  }
  const l = 1 / (1 - (s + r) / 2);
  if (s > 0 && e <= s) return Math.min(1, l * e * e / (2 * s));
  if (r > 0 && e >= 1 - r) {
    const m = e - (1 - r);
    return Math.min(1, l * (s / 2 + (1 - r - s) + (m - m * m / (2 * r))));
  }
  return Math.min(1, l * (s / 2 + (e - s)));
}
function Ws(t, a) {
  const n = Sa(t);
  if (!n) return { x: 0, y: 0 };
  const e = n.points, s = n.relative ? { x: 0, y: 0 } : e[0], r = e.length - 1, l = Math.min(1, Math.max(0, Number(a) || 0)) * r, m = Math.min(r - 1, Math.floor(l)), c = l - m, i = e[m], f = e[m + 1];
  return {
    x: i.x - s.x + (f.x - i.x) * c,
    y: i.y - s.y + (f.y - i.y) * c
  };
}
function Ie(t, a) {
  var s;
  const n = Wn(t), e = [];
  for (let r = 0; r < n; r += 1)
    e.push(Hs(t, r, a));
  return {
    type: ((s = t.iterate) == null ? void 0 : s.type) || "lt",
    intervalMs: Ba(t),
    unitDurationMs: na(t),
    unitCount: n,
    elapsedMs: a,
    unitProgress: e
  };
}
function Fa(t) {
  return t != null && t.repeatIndefinite ? 1 : Math.max(1, Math.min(Im, Math.floor(Number(t == null ? void 0 : t.repeat) || 1)));
}
function Gs(t) {
  return Math.max(0, Math.min(Em, Number(t == null ? void 0 : t.delay) || 0));
}
function Gn(t) {
  return ((t == null ? void 0 : t.tracks) || []).find((a) => a.attrName === "style.visibility") || null;
}
function Pa(t) {
  if (t != null && t.mediaCmd) return null;
  if ((t == null ? void 0 : t.presetClass) === "path")
    return Sa(t) ? null : "Unsupported motion path: animMotion has no usable path";
  if (!Gn(t) && !Ns.has(t == null ? void 0 : t.presetClass))
    return `Unsupported preset class: ${(t == null ? void 0 : t.presetClass) || "unknown"}`;
  const a = (t == null ? void 0 : t.filter) || "";
  return a && !a.includes("fade") && ln(a, 1) === null && !Zs(a) ? `Unsupported animation filter: ${a}` : null;
}
function cn(t) {
  const a = [];
  let n = 0;
  for (const e of t || []) {
    const s = da(e) * Fa(e), r = Gs(e), l = (e == null ? void 0 : e.trigger) === "afterEffect" && r === 0 ? n + r : r;
    a.push({ effect: e, start: l, end: l + s }), n = l + s;
  }
  return a;
}
function qm(t) {
  const a = /* @__PURE__ */ new Map();
  for (const n of (t == null ? void 0 : t.targets) || []) a.set(n.targetId, !0);
  for (const n of (t == null ? void 0 : t.initialHidden) || []) a.set(n, !1);
  return a;
}
const Zm = Object.freeze({
  visible: !0,
  opacity: 1,
  clipPath: null,
  maskImage: null,
  translateX: 0,
  translateY: 0,
  scaleX: 1,
  scaleY: 1,
  rotate: 0
});
function ta(t) {
  return { ...Zm, visible: t };
}
function zm(t, a) {
  return Pa(t) ? t.presetClass === "entr" ? ta(!0) : t.presetClass === "exit" ? a ? null : ta(!1) : null : null;
}
function Hm(t, a) {
  if (t != null && t.mediaCmd || a < 0 || a !== 1 / 0 && !Number.isFinite(a)) return null;
  const n = na(t), e = Fa(t), s = da(t) * e, r = (t == null ? void 0 : t.motion) || {}, l = Number(r.fromX) || 0, m = Number(r.fromY) || 0, c = Number(r.toX) || 0, i = Number(r.toY) || 0, f = (M) => ({
    translateX: l + (c - l) * M,
    translateY: m + (i - m) * M
  }), o = t == null ? void 0 : t.transform, x = (M) => o ? {
    scaleX: o.fromScaleX + (o.toScaleX - o.fromScaleX) * M,
    scaleY: o.fromScaleY + (o.toScaleY - o.fromScaleY) * M,
    rotate: o.fromRotate + (o.toRotate - o.fromRotate) * M
  } : { scaleX: 1, scaleY: 1, rotate: 0 };
  if (t.presetClass === "path") {
    const M = Sa(t);
    if (!M) return null;
    const v = da(t), S = a >= v * e ? 1 : a % v / v, B = Ws(t, Us(S, M.accel, M.decel));
    return { ...ta(!0), translateX: B.x, translateY: B.y };
  }
  const d = Gn(t);
  if (d && !Ns.has(t.presetClass)) {
    const M = Math.max(1, Math.min(Un, Number(d.duration) || n)), v = (d.keyframes || []).map((B) => ({ at: Math.min(1, Math.max(0, Number(B.at) || 0)), value: B.value })).sort((B, F) => B.at - F.at);
    if (!v.length) return null;
    if (a >= M * e)
      return { ...ta(v.at(-1).value === "visible") };
    const N = a % M;
    let S = v[0].value;
    for (const B of v)
      B.at * M <= N + 1e-9 && (S = B.value);
    return { ...ta(S === "visible") };
  }
  const y = t.presetClass === "entr", u = (t == null ? void 0 : t.filter) || "", p = u.includes("fade");
  if (Ca(t)) {
    const M = da(t);
    if (a >= M * e)
      return {
        ...ta(y),
        opacity: y ? 1 : 0,
        clipPath: null,
        maskImage: null,
        ...f(1),
        ...x(1),
        iterate: Ie(t, 1 / 0)
      };
    const v = a % M / M, N = y ? rn(v) : On(v);
    return {
      visible: !0,
      opacity: y ? N : 1 - N,
      clipPath: null,
      maskImage: null,
      ...f(N),
      ...x(N),
      iterate: Ie(t, a)
    };
  }
  if (a >= s)
    return {
      ...ta(y),
      opacity: y ? 1 : p ? 0 : 1,
      clipPath: null,
      maskImage: null,
      ...f(1),
      ...x(1)
    };
  const w = a % n / n, A = y ? rn(w) : On(w), b = y ? A : 1 - A;
  return {
    visible: !0,
    opacity: p ? y ? A : 1 - A : 1,
    clipPath: ln(u, b, y),
    maskImage: zs(u, b, t == null ? void 0 : t.targetId),
    ...f(A),
    ...x(A)
  };
}
function Ea(t, a = {}) {
  if (!t || !Array.isArray(t.steps) || !Array.isArray(t.targets))
    throw new TypeError("sampleSlideAnimation requires parsed slide animation data");
  const n = Math.max(0, Math.min(t.steps.length, Math.floor(Number(a.step) || 0))), e = a.timeMs, s = !!a.ignoreExits, r = !!a.ignorePaths, l = /* @__PURE__ */ new Map();
  for (const c of t.targets)
    l.set(c.targetId, ta(qm(t).get(c.targetId) !== !1));
  const m = (c, i) => {
    if (Pa(c)) {
      const o = zm(c, s);
      o && i >= 0 && l.set(c.targetId, o);
      return;
    }
    if (s && c.presetClass === "exit" || r && c.presetClass === "path") return;
    const f = Hm(c, i);
    f && l.set(c.targetId, f);
  };
  for (let c = 0; c < n; c += 1)
    for (const { effect: i } of cn(t.steps[c])) m(i, 1 / 0);
  if (e !== void 0 && n < t.steps.length)
    for (const { effect: c, start: i } of cn(t.steps[n]))
      m(c, Number(e) - i);
  return l;
}
function Um(t) {
  const a = Array.isArray(t == null ? void 0 : t.steps) ? t.steps : [], n = Array.isArray(t == null ? void 0 : t.stepMeta) ? t.stepMeta : [];
  return a.map((e, s) => {
    var l, m;
    const r = cn(e);
    return {
      index: s,
      trigger: ((l = n[s]) == null ? void 0 : l.trigger) || "click",
      delay: Math.max(0, Number((m = n[s]) == null ? void 0 : m.delay) || 0),
      duration: r.reduce((c, i) => Math.max(c, i.end), 0),
      targetIds: Array.from(new Set((e || []).map((c) => c.targetId))),
      effects: (e || []).map((c, i) => {
        var f, o, x;
        return {
          targetId: c.targetId,
          spid: c.spid,
          trigger: c.trigger,
          // clickEffect / withEffect / afterEffect / clickPar
          presetClass: c.presetClass,
          presetId: c.presetId,
          filter: c.filter,
          // 相对**步起点**的延迟（步容器的那一份不在这里，见 `step.delay`）
          delay: Gs(c),
          duration: na(c),
          totalMs: da(c) * Fa(c),
          start: ((f = r[i]) == null ? void 0 : f.start) ?? 0,
          repeat: Fa(c),
          repeatIndefinite: !!c.repeatIndefinite,
          ...c.mediaCmd ? { mediaCmd: c.mediaCmd } : {},
          // ⭐ R122：逐单元间隔暴露给宿主。`unitCount` 由渲染层 DOM 粒度决定，
          //   无 DOM 的采样层按 1 算 ⇒ `duration`/`totalMs` 不含后续单元；
          //   宿主可按 `intervalMs × (文本单元数 − 1)` 估算步内喂帧时长。
          ...Ca(c) ? {
            iterate: {
              type: ((o = c.iterate) == null ? void 0 : o.type) || "lt",
              intervalMs: Ba(c),
              unitDurationMs: na(c),
              // R122：slideAnimation() 会用渲染产物回填真实单元数；宿主可据此核对步时长。
              unitCount: Wn(c)
            }
          } : {},
          ...(x = c.audio) != null && x.length ? { audio: c.audio } : {},
          unsupported: Pa(c)
        };
      })
    };
  });
}
function bn(t, a) {
  const n = Array.isArray(t == null ? void 0 : t.steps) ? t.steps : [];
  if (!Array.isArray(t == null ? void 0 : t.targets)) return !1;
  const e = n[a];
  if (!Array.isArray(e)) return !1;
  const s = [0, 1, 250, 500, 1e3, 2500, 1 / 0], r = (m) => JSON.stringify(
    Array.from(Ea(t, { step: a, timeMs: m }).entries())
  ), l = r(s[0]);
  for (let m = 1; m < s.length; m += 1)
    if (r(s[m]) !== l) return !1;
  return !0;
}
function Wm(t, a, n = {}) {
  const e = Array.isArray(a) ? a : [];
  if (!e.length) return [];
  const { step: s = 0, timeMs: r = null, width: l = 0, height: m = 0 } = n, c = { step: s };
  r != null && (c.timeMs = r);
  const i = t && Array.isArray(t.steps) && Array.isArray(t.targets) ? Ea(t, c) : null;
  return e.filter((f) => {
    const o = i == null ? void 0 : i.get(String(f.spid));
    if (o && o.visible === !1) return !1;
    if (l > 0 && m > 0 && f.rect) {
      const { x = 0, y: d = 0, width: y = 0, height: u = 0 } = f.rect;
      if (x + y <= 0 || d + u <= 0 || x >= l || d >= m) return !1;
    }
    return !0;
  });
}
function Uc(t) {
  const a = [];
  for (const [n, e] of ((t == null ? void 0 : t.steps) || []).entries())
    for (const s of e) {
      const r = Pa(s);
      r && a.push({ step: n, targetId: s.targetId, reason: r });
    }
  return a;
}
const Gm = (t) => Math.min(1, Math.max(0, Number(t) || 0)), Xm = [
  "visibility",
  "opacity",
  "clip-path",
  "mask-image",
  "transform",
  "translate",
  "rotate",
  "scale",
  "transform-box",
  "transform-origin"
];
function De(t) {
  var a, n;
  for (const e of Xm) (n = (a = t == null ? void 0 : t.style) == null ? void 0 : a.removeProperty) == null || n.call(a, e);
}
function Xs(t) {
  const a = String(t || "").trim();
  if (!a) return null;
  const n = /^inset\(\s*([^)]+)\s*\)$/i.exec(a);
  if (!n) return null;
  const e = n[1].trim().split(/\s+/);
  if (e.length < 1 || e.length > 4) return null;
  const s = e.map((i) => {
    if (i === "0" || i === "0px") return 0;
    const f = /^([\d.]+)%$/.exec(i);
    return f ? Number(f[1]) / 100 : null;
  });
  if (s.some((i) => i === null || !Number.isFinite(i))) return null;
  const [r = 0, l = r, m = r, c = l] = s;
  return { top: r, right: l, bottom: m, left: c };
}
function Vm(t) {
  return t ? !(t.maskImage || t.iterate || t.clipPath && !Xs(t.clipPath)) : !0;
}
function Ym(t, a, n, e) {
  if (!a || n && n.visible === !1) return;
  const s = Gm((n == null ? void 0 : n.opacity) ?? 1);
  if (s <= 0) return;
  const { rect: r, logicalWidth: l, logicalHeight: m, scale: c, canvasWidth: i, canvasHeight: f } = e, o = n != null && n.clipPath ? Xs(n.clipPath) : null, x = (Number(n == null ? void 0 : n.translateX) || 0) * l * c, d = (Number(n == null ? void 0 : n.translateY) || 0) * m * c, y = Number((n == null ? void 0 : n.scaleX) ?? 1), u = Number((n == null ? void 0 : n.scaleY) ?? 1), p = Number.isFinite(y) ? y : 1, w = Number.isFinite(u) ? u : 1, A = (Number(n == null ? void 0 : n.rotate) || 0) * Math.PI / 180, b = !!(x || d || p !== 1 || w !== 1 || A), M = (r.x + r.width / 2) * c, v = (r.y + r.height / 2) * c;
  if (t.save(), t.globalAlpha = s, b && (t.translate(M + x, v + d), t.rotate(A), t.scale(p, w), t.translate(-M, -v)), o) {
    const N = o.left * r.width * c, S = o.right * r.width * c, B = o.top * r.height * c, F = o.bottom * r.height * c, L = Math.max(0, r.width * c - N - S), j = Math.max(0, r.height * c - B - F);
    t.beginPath(), t.rect(r.x * c + N, r.y * c + B, L, j), t.clip();
  }
  t.drawImage(a, 0, 0, i, f), t.restore();
}
const Km = 2, Qm = 30, Et = {
  barRatio: 0.16,
  // 条高 / 媒体高
  barMin: 26,
  // 逻辑 px：小媒体上控件也要够大才点得到
  barMax: 56,
  minBarWidth: 180,
  // 视频：画面再窄也要一条点得到的条
  pad: 0.16,
  // 条内边距 / 条高
  btnRatio: 0.62,
  // 按钮边长 / 条高
  trackRatio: 0.16,
  // 进度条厚度 / 条高
  // R111：音频的条挂在图标**下方**、按「播放 + 一条能拖的进度条」定宽，
  // ⛔ 而且**不画喇叭按钮**：页面上那张喇叭是 PPT 自己的封面图，再画一个喇叭
  //    （哪怕是"静音"样式）就成了宿主报的「两个音频控件」。静音本来也是文档级的
  //    （`setMuted`），不差这一个重复入口。
  audioBarGap: 5,
  // 条与图标下沿的间距（slide 逻辑 px）
  audioBarMinHeight: 30,
  // 音频条高度下限：43px 的图标配 26px 的条太难点
  audioBarMinWidth: 132,
  // 音频条宽度下限：播放键 + 一条真能拖的进度条
  fadeMs: 200,
  // 淡入淡出
  // R109：进场展示窗口的长度 —— 亮这么久之后**只留悬停项**。
  // ⛔ 它不是「多久没动指针」：指针动一下**不**续期（否则一页 N 个媒体仍然 N 条一起亮）。
  autoHideMs: 2600,
  uiFps: 10
  // 音频在播 / 控件动画时的泵频（比视频的 30fps 低一个量级）
}, Jm = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  m4a: "audio/mp4",
  wav: "audio/wav",
  mp3: "audio/mpeg",
  wmv: "video/x-ms-wmv",
  avi: "video/x-msvideo",
  mpg: "video/mpeg",
  webm: "video/webm",
  ogg: "audio/ogg"
};
function Te(t, a) {
  if (a && a !== "application/octet-stream") return a;
  const n = String(t || "").split(".").pop().toLowerCase();
  return Jm[n] || "";
}
function tc(t, a = {}) {
  const n = a.readPart || (t == null ? void 0 : t.readPart), e = typeof a.onFrame == "function" ? a.onFrame : null, s = a.muted === !0, r = Math.max(1, Math.floor(a.maxPlates ?? Km)), l = Math.max(1, Math.floor(a.maxFps ?? Qm)), m = a.controls === "always" || a.controls === "never" ? a.controls : "auto", c = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let o = -1, x = !1, d = s, y = !1, u = 0, p = null, w = null, A = null, b = null, M = 0, v = 0;
  const N = /* @__PURE__ */ new Set();
  let S = null;
  const B = /* @__PURE__ */ new Set();
  function F(_) {
    if (B.has(_)) {
      B.delete(_), wt(_);
      try {
        _.el.pause();
      } catch {
      }
      _.el.removeAttribute("src");
      try {
        _.el.load();
      } catch {
      }
      _.url && URL.revokeObjectURL(_.url);
    }
  }
  function L() {
    for (const _ of Array.from(B)) F(_);
  }
  async function j({ part: _, mime: W } = {}) {
    if (x) return { ok: !1, reason: "disposed" };
    if (!_) return { ok: !1, reason: "missing part" };
    if (!n) return { ok: !1, reason: "no readPart" };
    let nt;
    try {
      nt = await n(_);
    } catch (ut) {
      return { ok: !1, reason: `readPart: ${(ut == null ? void 0 : ut.message) || ut}` };
    }
    if (!nt) return { ok: !1, reason: "audio part missing" };
    const ct = URL.createObjectURL(new Blob([nt], { type: Te(_, W) || void 0 })), ft = document.createElement("audio");
    ft.preload = "auto", ft.src = ct, ft.muted = d;
    const it = { el: ft, url: ct, part: _ };
    B.add(it), ft.addEventListener("ended", () => F(it), { once: !0 }), ft.addEventListener("error", () => F(it), { once: !0 });
    const gt = S ? dt(it) ? "track" : "failed" : "direct";
    try {
      return await ft.play(), { ok: !0, part: _, routed: gt };
    } catch (ut) {
      return F(it), { ok: !1, reason: `play blocked: ${(ut == null ? void 0 : ut.name) || (ut == null ? void 0 : ut.message) || ut}`, routed: gt };
    }
  }
  const g = (_, W) => `${_}/${W}`, P = (_, W) => `${_}:${W}`, I = (_, W, nt) => `${_}:${W}:step${nt}`, E = /* @__PURE__ */ new Map(), Z = Math.max(1, Math.floor(a.maxAnimatedPlates ?? 4));
  function T(_, W) {
    const nt = g(_, W.id), ct = c.get(nt);
    if (ct) return ct;
    const ft = {
      id: W.id,
      slideIndex: _,
      kind: W.kind === "audio" ? "audio" : "video",
      part: W.part,
      mime: Te(W.part, W.mime),
      rect: W.rect,
      posterPart: W.posterPart || null,
      phase: "idle",
      // idle | loading | ready | playing | paused | ended | unsupported
      unsupported: null,
      // "missing" | "codec" | "blocked" | "decode"
      el: null,
      url: null,
      posterImage: null,
      posterUrl: null,
      // none | pending | ready | broken（R105：让宿主语料里到底有没有封面**可自查**）
      posterState: W.posterPart ? "pending" : "none",
      // R105：最后一次**成功**画出去的视频帧。seek / 缓冲时 readyState 掉到 1，
      // 此刻既没有新帧又没有可用封面，用它顶住，别露出静态底盘（那是个黑块）。
      lastFrame: null,
      // 控件透明度。`null` = **还没画过** ⇒ 首帧直接取 `controlTarget()` 的值（不淡入）。
      // ⛔ 旧代码首帧恒为 1（为了「第一眼就在」）：音频改成只认悬停之后，静止页首帧
      //    会画出一条**本该不亮**的条，而宿主不重画就没人把它淡掉 ⇒ 页面上一直挂着
      //    两个音频控件（连报三轮的那个现象的最后一层）。
      // R109：淡入淡出按**墙上时钟**插值（`fadeFrom` → `ctlTarget`，见 `paintControls`），
      //   不再按「上一帧到这一帧的间隔」推进 —— 帧稀疏时（没有视频在播）间隔会被
      //   clamp 到 500ms ≫ fadeMs 200ms ⇒ 第一帧就一步走完，看起来是「啪一下消失」。
      ctlAlpha: null,
      ctlTarget: null,
      fadeFrom: 0,
      fadeStart: 0,
      geo: null
      // 最近一次绘制用的几何（命中判据复用它，杜绝第二个真源）
    };
    return c.set(nt, ft), ft;
  }
  function q(_) {
    if (typeof document > "u") return !1;
    const W = document.createElement(_.kind === "audio" ? "audio" : "video");
    return _.mime ? W.canPlayType(_.mime) !== "" : "";
  }
  function D(_, W) {
    _.phase = "unsupported", _.unsupported = W, rt();
  }
  async function C(_) {
    if (_.phase !== "idle") return _;
    if (!n)
      return D(_, "missing"), _;
    if (!q(_))
      return D(_, "codec"), _;
    _.phase = "loading";
    let W = null;
    try {
      W = await n(_.part);
    } catch {
      W = null;
    }
    if (x) return _;
    if (!W || !W.length)
      return D(_, "missing"), _;
    const nt = document.createElement(_.kind);
    nt.preload = "auto", nt.muted = d, nt.playsInline = !0, nt.src = _.url = URL.createObjectURL(new Blob([W], { type: _.mime || void 0 })), nt.addEventListener("error", () => {
      D(_, "decode"), _.el = null;
    }), nt.addEventListener("ended", () => {
      _.phase = "ended";
    });
    for (const ct of ["seeked", "canplay", "loadeddata"])
      nt.addEventListener(ct, () => rt());
    if (_.el = nt, _.posterPart)
      try {
        const ct = await n(_.posterPart);
        if (ct && !x) {
          _.posterUrl = URL.createObjectURL(new Blob([ct]));
          const ft = new Image();
          ft.onload = () => {
            _.posterState = "ready", rt();
          }, ft.onerror = () => {
            _.posterState = "broken";
          }, _.posterImage = ft, ft.src = _.posterUrl;
        } else
          _.posterState = "broken";
      } catch {
        _.posterState = "broken";
      }
    return dt(_), J(), _;
  }
  function tt(_) {
    var W, nt;
    if (wt(_), _.el) {
      try {
        _.el.pause();
      } catch {
      }
      _.el.removeAttribute("src"), (nt = (W = _.el).load) == null || nt.call(W), _.el = null;
    }
    _.url && (URL.revokeObjectURL(_.url), _.url = null), _.posterUrl && (URL.revokeObjectURL(_.posterUrl), _.posterUrl = null), _.posterImage = null, _.lastFrame = null, _.posterState = _.posterPart ? "pending" : "none", _.phase !== "unsupported" && (_.phase = "idle"), J();
  }
  function Q() {
    const _ = [];
    for (const W of f.get(o) || []) {
      const nt = c.get(g(o, W.id));
      !nt || !nt.el || _.push({
        id: nt.id,
        kind: nt.kind,
        element: nt.el,
        phase: nt.phase,
        unsupported: nt.unsupported,
        muted: !!nt.el.muted
      });
    }
    return _;
  }
  function J() {
    if (x) return;
    const _ = Q();
    for (const W of Array.from(N))
      try {
        W(_);
      } catch {
      }
  }
  function dt(_) {
    if (!S || !_.el) return !1;
    if (S.sources.has(_.el)) return !0;
    try {
      const W = S.ctx.createMediaElementSource(_.el);
      return W.connect(S.gain), S.sources.set(_.el, W), !0;
    } catch {
      return !1;
    }
  }
  function wt(_) {
    if (!S || !_.el) return;
    const W = S.sources.get(_.el);
    if (W) {
      try {
        W.disconnect();
      } catch {
      }
      S.sources.delete(_.el);
    }
  }
  function mt(_) {
    for (const W of c.values())
      if (!(W.kind !== _ || W.phase !== "playing" || !W.el))
        return !0;
    return !1;
  }
  function pt() {
    return mt("video");
  }
  function V() {
    return mt("audio");
  }
  function K(_ = pa()) {
    if (A || v > _) return !0;
    for (const W of c.values())
      if (Math.abs((W.ctlAlpha ?? 0) - (W.ctlTarget ?? 0)) > 0.01) return !0;
    return !1;
  }
  function ht() {
    return pt() || V() || K();
  }
  function ot() {
    if (x) return;
    const _ = pa(), W = pt() ? 1e3 / l : 1e3 / Et.uiFps;
    if (_ - u < W) {
      h();
      return;
    }
    u = _;
    const nt = ht();
    if (nt && e && e(), !nt) {
      H();
      return;
    }
    h();
  }
  function h() {
    if (y || x) return;
    y = !0;
    const _ = () => {
      y = !1, ot();
    };
    typeof requestAnimationFrame == "function" ? p = requestAnimationFrame(_) : p = setTimeout(_, 1e3 / l);
  }
  function H() {
    y = !1, p != null && (typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(p) : clearTimeout(p), p = null);
  }
  const z = () => {
    typeof document < "u" && document.hidden ? H() : ht() && h();
  };
  typeof document < "u" && document.addEventListener && document.addEventListener("visibilitychange", z);
  function k(_) {
    return _.phase === "unsupported" && _.unsupported !== "blocked";
  }
  function R(_) {
    return k(_) ? 0 : m === "always" || A === _.id || w === _.id ? 1 : 0;
  }
  function $() {
    pa(), typeof setTimeout == "function" && (b != null && clearTimeout(b), b = setTimeout(() => {
      b = null, X();
    }, Et.autoHideMs));
  }
  function U() {
    b != null && (clearTimeout(b), b = null);
  }
  function X() {
    const _ = pa();
    M = _, v = _ + Et.fadeMs + 100, h();
  }
  function O(_, W, { slideW: nt, slideH: ct, scale: ft, now: it, suppressControls: gt }) {
    var bt;
    if (m === "never" || m !== "always" && ((bt = gt == null ? void 0 : gt.has) != null && bt.call(gt, W.id))) {
      W.geo = null;
      return;
    }
    const ut = R(W);
    W.ctlAlpha == null ? (W.ctlAlpha = W.fadeFrom = W.ctlTarget = ut, W.fadeStart = 0) : ut !== W.ctlTarget && (W.ctlTarget = ut, W.fadeFrom = W.ctlAlpha, W.fadeStart = ut === 0 && M > 0 ? M : it);
    const At = Kt((it - W.fadeStart) / Et.fadeMs, 0, 1);
    W.ctlAlpha = W.fadeFrom + (ut - W.fadeFrom) * At, W.geo = nc(W, nt, ct), W.ctlAlpha > 0.01 ? ec(_, W, W.geo, ft, W.ctlAlpha) : k(W) && mc(_, W.geo, ft);
  }
  function Y(_, W, nt, ct = !0) {
    let ft = null;
    for (const it of f.get(_) || []) {
      const gt = c.get(g(_, it.id));
      if (!gt || ct && gt.ctlAlpha < 0.05 || k(gt)) continue;
      !ft && m !== "never" && gt.rect && vn(W, nt, gt.rect) && (ft = gt);
      const ut = gt.geo;
      if (!ut || W < ut.x || W > ut.x + ut.width || nt < ut.y || nt > ut.y + ut.height) continue;
      if (vn(W, nt, ut.play)) return { entry: gt, part: "play" };
      if (ut.mute && vn(W, nt, ut.mute)) return { entry: gt, part: "mute" };
      const At = ut.play.x + ut.play.width + ut.pad / 2, bt = (ut.mute ? ut.mute.x : ut.x + ut.width) - ut.pad / 2;
      return W >= At && W <= bt ? { entry: gt, part: "track", ratio: Kt((W - ut.track.x) / Math.max(1, ut.track.width), 0, 1) } : { entry: ft || gt, part: null };
    }
    return ft ? { entry: ft, part: null } : null;
  }
  function et(_, W) {
    const nt = _.el, ct = nt && Number.isFinite(nt.duration) ? nt.duration : 0;
    if (!(!nt || !(ct > 0)))
      try {
        nt.currentTime = Kt(W, 0, 1) * ct;
      } catch {
      }
  }
  async function at(_) {
    _.phase === "playing" ? yt.pause(_.id) : await yt.play(_.id);
  }
  function rt() {
    x || (ht() ? h() : e && e());
  }
  const yt = {
    /** R122：动画音效一次性起播（由 ppt-renderer 的 audioCommandsAt 驱动）。 */
    playSound: j,
    /** 切页 / dispose 时停掉并释放所有动画音效。 */
    stopSounds: L,
    /** 这一页有没有要画的视频（决定宿主能不能复用静态底盘）。 */
    hasVideo(_) {
      return (f.get(_) || []).some((nt) => nt.kind !== "audio");
    },
    /** 开一次控件展示窗口：由动画命令起播的媒体不是「翻页」，宿主需要显式叫一次。 */
    reveal() {
      x || $();
    },
    /** 缓存的底盘；step 给了就取该步的动画态底盘，没给就是静态底盘。 */
    plateFor(_, W, nt = null) {
      return nt != null ? E.get(I(_, W, nt)) || null : i.get(P(_, W)) || null;
    },
    /** 登记这一页的媒体清单并切换「当前页」（离开的页会被停下）。 */
    setActive(_, W) {
      if (x) return;
      if (Array.isArray(W) && f.set(_, W), o !== -1 && o !== _) {
        w = null, A = null, L();
        for (const ct of c.values())
          if (ct.slideIndex === o && ct.el) {
            ct.el.pause(), ct.phase === "playing" && (ct.phase = "paused");
            try {
              ct.el.currentTime = 0;
            } catch {
            }
            ct.lastFrame = null;
          }
        H();
      }
      const nt = o !== _;
      o = _, nt && ($(), J());
    },
    /**
     * 在 `prepareFrame` 的 decorate 里调用：先把「还没画视频」的画面留一份底盘，
     * 再把媒体画上去。
     *
     * @param {boolean} [animated] 这一帧是**带动画状态**的（`animationStep` 生效了）。
     *   带动画的帧不烘底盘 —— 底盘的语义是「无动画的静态页」，拿动画帧去烘会让之后
     *   不带 `animationStep` 的静态重画也带着最后一次推进的动画状态（R106 之前
     *   这个方向的污染同样存在，只是被「命中底盘就丢 step」盖住了）。
     */
    async paintInto(_, {
      slideIndex: W,
      media: nt,
      items: ct,
      width: ft,
      height: it,
      scale: gt,
      animated: ut,
      activate: At,
      plateStep: bt,
      phase: Lt = "all",
      skipPlate: Ft = !1,
      suppressControls: Zt = null
    }) {
      if (x || !_) return;
      if (Array.isArray(nt) && f.set(W, nt), At !== !1 && yt.setActive(W, nt), Lt === "all" && !Ft && ft > 0 && it > 0) {
        const Gt = bt == null ? null : I(W, gt, bt), Ct = P(W, gt), zt = Gt ? E : i, Xn = Gt || Ct;
        if ((!ut || Gt) && !zt.has(Xn)) {
          const Na = document.createElement("canvas");
          Na.width = ft, Na.height = it, Na.getContext("2d").drawImage(_.canvas, 0, 0), zt.set(Xn, Na);
          const Ks = Gt ? Z : r;
          for (; zt.size > Ks; ) zt.delete(zt.keys().next().value);
        }
      }
      const xa = gt > 0 ? ft / gt : ft, It = gt > 0 ? it / gt : it, Bt = pa(), ea = Array.isArray(ct) ? ct : f.get(W) || [];
      for (const Gt of ea) {
        const Ct = T(W, Gt);
        if (Ct.phase === "idle" && await C(Ct), x) return;
        if (Lt !== "controls")
          if (Ct.phase === "unsupported")
            Pe(Ct) && Ua(_, Ct.posterImage, Ct.rect, gt);
          else {
            const zt = Ct.el;
            zt && Ct.kind !== "audio" && (zt.readyState >= 2 ? (Ua(_, zt, Ct.rect, gt), ac(Ct, zt, gt)) : Pe(Ct) ? Ua(_, Ct.posterImage, Ct.rect, gt) : Ct.lastFrame && Ua(_, Ct.lastFrame, Ct.rect, gt));
          }
        Lt !== "media" && O(_, Ct, { slideW: xa, slideH: It, scale: gt, now: Bt, suppressControls: Zt });
      }
    },
    /** 起播（幂等）。被自动播放策略拒绝是**常态**：落 `unsupported:"blocked"`，不抛。 */
    async play(_ = null) {
      if (x) return;
      const W = /* @__PURE__ */ new Set();
      for (const nt of f.get(o) || []) {
        if (_ && nt.id !== _) continue;
        if (!_ && nt.part) {
          if (W.has(nt.part)) continue;
          W.add(nt.part);
        }
        const ct = T(o, nt);
        if (ct.phase === "unsupported") continue;
        ct.phase === "idle" && await C(ct);
        const ft = ct.el;
        if (ft) {
          ft.muted = d;
          try {
            await ft.play(), ct.phase = "playing", ct.unsupported = null;
          } catch {
            ct.phase = "paused", ct.unsupported = "blocked";
          }
        }
      }
      ht() ? h() : rt();
    },
    pause(_ = null) {
      for (const W of c.values())
        _ && W.id !== _ || W.el && (W.el.pause(), W.phase === "playing" && (W.phase = "paused"));
      (!_ || !pt()) && H(), rt();
    },
    seek(_, W) {
      const nt = c.get(g(o, _));
      if (nt != null && nt.el && Number.isFinite(W))
        try {
          nt.el.currentTime = Math.max(0, W);
        } catch {
        }
    },
    setMuted(_) {
      d = _ !== !1;
      for (const W of c.values())
        W.el && (W.el.muted = d);
    },
    /** 白板 `PlaybackCapability` 要的那点状态；整页粒度（不传 id）。 */
    state(_ = null) {
      const W = f.get(o) || [];
      let nt = !1, ct = 0, ft = 0, it = null;
      for (const gt of W) {
        if (_ && gt.id !== _) continue;
        const ut = c.get(g(o, gt.id));
        ut && (ut.phase === "playing" && (nt = !0), ut.unsupported && !it && (it = ut.unsupported), ut.el && (ct = Math.max(ct, ut.el.currentTime || 0), ft = Math.max(ft, Number.isFinite(ut.el.duration) ? ut.el.duration : 0)));
      }
      return { playing: nt, time: ct, duration: ft, muted: d, unsupported: it };
    },
    /** 给宿主枚举用（工具栏要不要显示播放按钮）。 */
    list(_ = o) {
      return (f.get(_) || []).map((nt) => {
        const ct = c.get(g(_, nt.id));
        return {
          id: nt.id,
          kind: nt.kind,
          name: String(nt.part || "").split("/").pop(),
          unsupported: (ct == null ? void 0 : ct.unsupported) || null,
          // R105：封面自查口。`none` = 这份 pptx 里这条媒体**根本没有**封面部件
          //（那就是「seek 期间只能靠上一帧顶着」的语料）；`pending` = 有但还没解码完；
          // `ready` = 能用；`broken` = 有部件但字节取不到 / 图解码失败。
          poster: (ct == null ? void 0 : ct.posterState) || (nt.posterPart ? "pending" : "none")
        };
      });
    },
    /**
     * R104：翻页（或开文档）时**问一次**就拿到这一页的音频全貌。
     *
     * ⭐ 与 `elements()` / `onElements()` 的关键区别：`hasMedia` 取自**解析期的元数据**
     * （`slide.media`），**不依赖这一页画过没、也不依赖元素延迟建了没**。所以宿主可以在
     * 第一帧出来之前就决定「这个课件要不要开一路音频上行」。
     *
     * @param {number} slideIndex
     * @param {Array} [media] 这一页的媒体元数据；不传就用运行时已登记的清单
     *   （那要求这一页已经画过。**渲染器那层会自己传**，宿主直接调 `pageInfo(page)`
     *   不需要关心这个参数）
     * @param {Array} [animationAudio] R125：这一页**会随点击步起播**的动画音效 part 清单。
     *   ⛔ 只参与「要不要开上行」的决策，**不登记进 `slideMedia`**：音效没有形状、
     *   没有控件，混进 `media` 会让 `list()` / `liveElements()` 多出假条目。
     * @returns {{slideIndex:number, hasMedia:boolean, hasAnimationAudio:boolean, kinds:string[], elements:Array, track:MediaStreamTrack|null}}
     *   · `hasMedia` —— 决策用：这一页有没有音视频**或会起播的动画音效**（⇒ 要不要开上行实例）。
     *     ⭐ R125：纯音效课件也必须报 true，否则宿主连那条轨都不会建。
     *   · `hasAnimationAudio` —— 诊断用：`hasMedia` 是否由动画音效贡献。
     *   · `elements` —— 活元素句柄（**没画过这一页时为空**，元素仍是延迟建的；音效不在其中）
     *   · `track`    —— 那条**文档级**的汇总轨；⛔ 翻页不换轨，跨页恒等同一条
     *     （换一条 = 宿主换一次上行 = renegotiation）。没建轨时为 `null`。
     */
    pageInfo(_, W = null, nt = null) {
      var ut;
      const ct = Array.isArray(W) ? W : f.get(_) || [], ft = Array.isArray(nt) && nt.length > 0;
      Array.isArray(W) && Number.isInteger(_) && f.set(_, W);
      const it = [];
      for (const At of ct)
        At && At.kind && !it.includes(At.kind) && it.push(At.kind);
      const gt = [];
      for (const At of ct) {
        const bt = c.get(g(_, At.id));
        !bt || !bt.el || gt.push({
          id: bt.id,
          kind: bt.kind,
          element: bt.el,
          phase: bt.phase,
          unsupported: bt.unsupported,
          muted: !!bt.el.muted
        });
      }
      return {
        slideIndex: _,
        hasMedia: ct.length > 0 || ft,
        hasAnimationAudio: ft,
        kinds: it,
        elements: gt,
        track: ((ut = S == null ? void 0 : S.handle) == null ? void 0 : ut.track) || null
      };
    },
    /**
     * R103：**当前页**的媒体元素句柄（`HTMLVideoElement` / `HTMLAudioElement`）。
     *
     * 与 `list()` 的区别：`list()` 是元数据（可序列化，Worker 里也能用），这里是**活
     * 的元素**（只有主线程有）。宿主想自己接 WebAudio / 接别的分析器，从这里拿。
     *
     * ⛔ 元素是**延迟**建的（第一次画到这一页才取字节），所以刚开文档时这里常常是
     * 空数组 —— 请订阅 `onElements()`，不要只调一次。
     */
    elements() {
      return Q();
    },
    /**
     * R103：元素集合变化时回调（延迟加载 / 翻页 / 销毁），返回退订函数。
     *
     * ⛔ 订阅**当场**就会给一份当前快照：宿主往往在文档打开后才订阅，而那一刻元素
     * 可能已经建好了；不补这一次，宿主就永远等不到它。
     *
     * ⛔ 销毁时同样会回调一次 `[]` —— 那正是宿主该拆 WebAudio 接管的时刻（漏了就是
     * 「文档关了声音还在」）。
     */
    onElements(_) {
      if (typeof _ != "function") return () => {
      };
      N.add(_);
      try {
        _(Q());
      } catch {
      }
      return () => N.delete(_);
    },
    /**
     * R103：把**这一页所有素材的声音汇总成一条 `MediaStreamTrack`** 交出去。
     *
     * 宿主拿它去建一路 AudioPlayer（一个窗口一个实例，与素材数无关）。翻页不换轨：
     * 轨在文档级，页与页之间只是元素进出图，于是**不触发 renegotiation**。
     *
     * @param {object} [options]
     * @param {AudioContext} options.audioContext 宿主的上下文（**必须**与宿主上行用的是同一个）
     * @returns {{track: MediaStreamTrack|null, elements: () => Array, dispose: () => void}|null}
     *   `null` = 已销毁 / 没给上下文 / 环境没有 WebAudio。
     *
     * ⛔ 一个文档只有一条轨：重复调用返回**同一个** handle（多建一条会让宿主多开一个
     * 上行实例）。
     */
    createAudioTrack(_ = {}) {
      const W = _.audioContext || _.context;
      if (x || !W || typeof W.createMediaStreamDestination != "function") return null;
      if (S) return S.handle;
      const nt = W.createMediaStreamDestination(), ct = W.createGain();
      ct.gain.value = 1, ct.connect(nt);
      const ft = { ctx: W, gain: ct, dst: nt, sources: /* @__PURE__ */ new Map(), handle: null };
      S = ft, d = !1;
      for (const it of c.values())
        it.el && (it.el.muted = !1, dt(it));
      for (const it of B)
        it.el.muted = !1, dt(it);
      return ft.handle = {
        track: nt.stream.getAudioTracks()[0] || null,
        elements: () => Q(),
        dispose() {
          if (S === ft) {
            S = null, L();
            for (const it of ft.sources.values())
              try {
                it.disconnect();
              } catch {
              }
            ft.sources.clear();
            try {
              ft.gain.disconnect(), ft.dst.disconnect();
            } catch {
            }
            for (const it of ft.dst.stream.getTracks())
              try {
                it.stop();
              } catch {
              }
            d = !0;
            for (const it of c.values())
              it.el && (it.el.muted = !0);
          }
        }
      }, ft.handle;
    },
    /**
     * R102：只读命中测试（**不改任何状态**），坐标与 `pointer` 同口径。
     *
     * 两个用处：① 宿主想知道「指针此刻压在控件上吗」以便换光标 / 决定要不要把这次
     * 手势让给控件；② 测试据此定位控件，**不必复制一份几何**（复制几何等于给「画的
     * 按钮」和「能点的按钮」开第二个真源）。没渲染过的页返回 null —— 控件还没画出来，
     * 自然也点不到。
     *
     * ⛔ R110：这里**只报「控件命中」**（`part` 非空），**不报「悬停命中」** ——
     *   媒体区（视频画面 / 喇叭图标）内任意一点都会让控件亮起，若这里也跟着返回非
     *   null，宿主换光标的逻辑（白板 `hitMediaControl`）会把**整个视频区**都变成手型，
     *   而且「落在视频上」会被当成「落在控件上」，宿主的点击 / 拖窗手势会被自己挡掉。
     *   想让控件亮起来请转 `pointer({ phase: "move" })`，那是悬停唯一的入口。
     */
    hitTest(_) {
      if (x || !_) return null;
      const { x: W, y: nt } = _;
      if (!Number.isFinite(W) || !Number.isFinite(nt)) return null;
      const ct = Number.isInteger(_.slideIndex) ? _.slideIndex : o, ft = Y(ct, W, nt);
      return !ft || !ft.part ? null : { id: ft.entry.id, part: ft.part, ...ft.ratio != null ? { ratio: ft.ratio } : {} };
    },
    /**
      * R102：宿主把指针事件转进来 —— 这是帧内控件**唯一**需要宿主配合的地方。
      *
    * R109：`move` 现在**必须**转（不只转 `down`）。控件在「进场展示窗口」过后只留
    * **悬停项**，而悬停只有 `move` 能建立 / 取消：
    *   · `move` 命中 ⇒ 那一条立刻满不透明，且**一直留着**（悬停不过期）；
    *   · `move` 没命中 ⇒ 上一次的悬停被清掉，那一条淡出；
    *   · `leave` ⇒ 立刻收起全部（**推荐**：指针移出画布时坐标已不可信，命中不到任何
    *     窗口，`move` 这条路发不出来 —— 它是唯一的补漏通道）。
    *
    * R110：**「命中」= 指针落在媒体 `rect` 内**（画面 / 喇叭图标的整块），不要求压在
    * 控件条上；压在 play / mute / track 上才算「控件命中」（`hitTest` 报的那层）。
      * ⛔ 不转 `move` 的宿主：控件会在进场 `autoHideMs` 之后收起且**叫不回来**，
      *    这种宿主请传 `controls: "always"`。
      *
      * @param {object} event
      * @param {number} event.x **slide 逻辑坐标**（与 `slide.media[].rect` 同口径，不是屏幕/画布像素）
      * @param {number} event.y
      *   ⛔ `leave` **不需要**坐标（指针已经离开画布，宿主拿不到也**不该编**一个）：
      *      只带 `phase` 即可，带了的会被忽略。其余三个 phase 缺坐标 ⇒ 直接返回 false。
      * @param {"down"|"move"|"up"|"leave"} [event.phase="down"]
      * @param {number} [event.slideIndex] 默认当前页
      * @returns {boolean} true = 被控件消费，宿主**不要**再把它当窗口手势 / 动画点击处理
      *   （`move` 只在正在拖动进度条时才返回 true，否则会吃掉宿主的拖窗手势）
      */
    pointer(_) {
      if (x) return !1;
      const W = (_ == null ? void 0 : _.phase) || "down";
      if (W === "leave")
        return w = null, A = null, U(), X(), !1;
      const nt = _ == null ? void 0 : _.x, ct = _ == null ? void 0 : _.y;
      if (!Number.isFinite(nt) || !Number.isFinite(ct)) return !1;
      const ft = Number.isInteger(_ == null ? void 0 : _.slideIndex) ? _.slideIndex : o, it = Y(ft, nt, ct, W !== "move"), gt = w;
      if (w = it ? it.entry.id : null, it && (it.entry.ctlAlpha = 1), gt && gt !== w && X(), W === "move")
        return A && it && it.entry.id === A && it.part === "track" ? (et(it.entry, it.ratio), rt(), !0) : (it && rt(), !1);
      if (W === "up") {
        const ut = !!A;
        return A = null, ut && rt(), ut;
      }
      return !it || !it.part ? !1 : (it.part === "play" ? at(it.entry) : it.part === "mute" ? yt.setMuted(!d) : it.part === "track" && (A = it.entry.id, et(it.entry, it.ratio)), rt(), !0);
    },
    dispose() {
      if (!x) {
        x = !0, L(), H(), U(), v = 0, w = null, A = null, typeof document < "u" && document.removeEventListener && document.removeEventListener("visibilitychange", z), S && S.handle.dispose();
        for (const _ of c.values()) tt(_);
        c.clear(), i.clear(), E.clear(), f.clear();
        for (const _ of Array.from(N))
          try {
            _([]);
          } catch {
          }
        N.clear();
      }
    }
  };
  return yt;
}
function Ua(t, a, n, e) {
  if (!(!a || !n || !(n.width > 0) || !(n.height > 0)))
    try {
      t.drawImage(
        a,
        n.x * e,
        n.y * e,
        n.width * e,
        n.height * e
      );
    } catch {
    }
}
const Be = 2048;
function ac(t, a, n) {
  const e = t.rect;
  if (!e || !(e.width > 0) || !(e.height > 0) || !(n > 0)) return;
  const s = Math.min(Be, Math.max(1, Math.round(e.width * n))), r = Math.min(Be, Math.max(1, Math.round(e.height * n)));
  let l = t.lastFrame;
  l || (l = document.createElement("canvas"), t.lastFrame = l), (l.width !== s || l.height !== r) && (l.width = s, l.height = r);
  const m = l.getContext("2d");
  if (m)
    try {
      m.clearRect(0, 0, s, r), m.drawImage(a, 0, 0, s, r);
    } catch {
    }
}
function Pe(t) {
  const a = t.posterImage;
  return !!(a && a.complete && a.naturalWidth > 0 && a.naturalHeight > 0);
}
function pa() {
  return typeof performance < "u" ? performance.now() : Date.now();
}
function Kt(t, a, n) {
  return t < a ? a : t > n ? n : t;
}
function vn(t, a, n) {
  return t >= n.x && t <= n.x + n.width && a >= n.y && a <= n.y + n.height;
}
function qn(t, a, n, e, s, r) {
  const l = Math.max(0, Math.min(r, e / 2, s / 2));
  t.beginPath(), t.moveTo(a + l, n), t.lineTo(a + e - l, n), t.quadraticCurveTo(a + e, n, a + e, n + l), t.lineTo(a + e, n + s - l), t.quadraticCurveTo(a + e, n + s, a + e - l, n + s), t.lineTo(a + l, n + s), t.quadraticCurveTo(a, n + s, a, n + s - l), t.lineTo(a, n + l), t.quadraticCurveTo(a, n, a + l, n), t.closePath();
}
function nc(t, a, n) {
  const e = t.rect || {}, s = Math.max(1, e.width || 0), r = Math.max(1, e.height || 0), l = t.kind === "audio", m = l ? Kt(r * Et.barRatio, Et.audioBarMinHeight, Et.barMax) : Kt(r * Et.barRatio, Et.barMin, Et.barMax), c = m * Et.pad, i = m * Et.btnRatio, f = l ? Math.max(s, Et.audioBarMinWidth) : Math.max(s, Et.minBarWidth), o = l ? (e.y || 0) + r + Et.audioBarGap : (e.y || 0) + r - m, x = Kt((e.x || 0) + s / 2 - f / 2, 0, Math.max(0, a - f)), d = Kt(o, 0, Math.max(0, n - m)), y = { x: x + c, y: d + (m - i) / 2, width: i, height: i }, u = l ? null : { x: x + f - c - i, y: d + (m - i) / 2, width: i, height: i }, p = Math.max(1.5, m * Et.trackRatio), w = Math.max(p, c), A = l ? i * 0.28 : 0, b = (u ? u.x - c : x + f - c - A) - w, M = {
    x: y.x + i + w,
    y: d + (m - p) / 2,
    width: Math.max(4, b - (y.x + i + w)),
    height: p
  };
  return { x, y: d, width: f, height: m, pad: c, play: y, mute: u, track: M, knob: w };
}
function ec(t, a, n, e, s) {
  const r = e > 0 ? e : 1;
  t.save(), t.globalAlpha = Kt(s, 0, 1), t.fillStyle = "rgba(18,18,18,0.62)", t.fillRect(n.x * r, n.y * r, n.width * r, n.height * r), rc(t, n.play, r, a.phase === "playing");
  const l = a.el, m = l && Number.isFinite(l.duration) ? l.duration : 0, c = m > 0 ? Kt((l.currentTime || 0) / m, 0, 1) : 0, i = n.track;
  t.fillStyle = "rgba(255,255,255,0.30)", qn(t, i.x * r, i.y * r, i.width * r, i.height * r, i.height / 2 * r), t.fill(), c > 0 && (t.fillStyle = "#ffffff", qn(t, i.x * r, i.y * r, i.width * c * r, i.height * r, i.height / 2 * r), t.fill()), t.beginPath(), t.arc(
    (i.x + i.width * c) * r,
    (i.y + i.height / 2) * r,
    n.knob * r,
    0,
    Math.PI * 2
  ), t.fillStyle = "#ffffff", t.fill(), n.mute && lc(t, n.mute, r, sc(a)), t.restore();
}
function sc(t) {
  return t.el ? !!t.el.muted : !0;
}
function rc(t, a, n, e) {
  const s = a.x * n, r = a.y * n, l = a.width * n, m = a.height * n;
  if (t.fillStyle = "#ffffff", e) {
    const c = l * 0.26, i = l * 0.2, f = s + (l - c * 2 - i) / 2;
    t.fillRect(f, r + m * 0.18, c, m * 0.64), t.fillRect(f + c + i, r + m * 0.18, c, m * 0.64);
    return;
  }
  t.beginPath(), t.moveTo(s + l * 0.28, r + m * 0.16), t.lineTo(s + l * 0.82, r + m * 0.5), t.lineTo(s + l * 0.28, r + m * 0.84), t.closePath(), t.fill();
}
const Ne = {
  on: [
    "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
    "M16 9a5 5 0 0 1 0 6",
    "M19.364 18.364a9 9 0 0 0 0-12.728"
  ].join(" "),
  off: [
    "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
    "M22 9 16 15",
    "M16 9 22 15"
  ].join(" ")
};
let Ln = null;
function Oe() {
  return Ln || (Ln = {
    on: new Path2D(Ne.on),
    off: new Path2D(Ne.off)
  }), Ln;
}
function lc(t, a, n, e) {
  const s = a.width * n, r = a.height * n, l = Math.min(s, r), m = l / 24;
  t.save(), t.translate(a.x * n + (s - l) / 2, a.y * n + (r - l) / 2), t.scale(m, m), t.strokeStyle = "#ffffff", t.lineWidth = 2.2, t.lineCap = "round", t.lineJoin = "round", t.stroke(e ? Oe().off : Oe().on), t.restore();
}
function mc(t, a, n) {
  if (!a) return;
  const e = n > 0 ? n : 1, s = "Unplayable", r = Math.max(9, a.height * 0.34);
  t.save(), t.font = `${r}px sans-serif`, t.textBaseline = "middle";
  const l = r * 0.5, m = t.measureText(s).width + l * 2, c = r * 1.7;
  t.fillStyle = "rgba(18,18,18,0.72)", qn(t, a.x * e, a.y * e, m * e, c * e, c * 0.2 * e), t.fill(), t.fillStyle = "rgba(255,255,255,0.85)", t.fillText(s, (a.x + l) * e, (a.y + c / 2) * e), t.restore();
}
function Rn(t, a) {
  return a === t || t.contains(a);
}
function Mn(t, a) {
  var r;
  const n = String(a.spid), e = '[data-source="slide"][data-spid]', s = (r = t.matches) != null && r.call(t, e) && t.getAttribute("data-spid") === n ? t : Array.from(t.querySelectorAll(e)).find((l) => l.getAttribute("data-spid") === n);
  return s ? !a.textRange || a.textRange.kind !== "paragraph" ? [s] : Array.from(s.querySelectorAll("[data-text-paragraph]")).filter((l) => {
    const m = Number(l.getAttribute("data-text-paragraph"));
    return m >= a.textRange.start && m <= a.textRange.end;
  }) : [];
}
function cc(t) {
  const a = [];
  for (const n of t) {
    if (String(n.tagName || "").toLowerCase() === "text") {
      a.push(n);
      continue;
    }
    const e = Array.from(n.querySelectorAll("text"));
    e.length ? a.push(...e) : a.push(n);
  }
  return a;
}
function ic(t) {
  const a = [];
  for (const n of t) {
    const e = String(n.tagName || "").toLowerCase() === "text" ? [n] : Array.from(n.querySelectorAll("text"));
    for (const s of e) {
      if (s.getAttribute("data-iterate-split") === "1") {
        a.push(...Array.from(s.querySelectorAll("tspan")));
        continue;
      }
      const r = Array.from(s.querySelectorAll("tspan")), l = r.length ? r.flatMap((m) => {
        const c = mn(m.textContent || "");
        return c.length <= 1 ? [m] : c.map((i) => {
          const f = m.cloneNode(!1);
          return f.textContent = i, f;
        });
      }) : mn(s.textContent || "").map((m) => {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        return c.textContent = m, c;
      });
      s.replaceChildren(...l), s.setAttribute("data-iterate-split", "1"), a.push(...l);
    }
  }
  return a;
}
function $n(t, a) {
  return a && a !== "lt" ? ic(t) : cc(t);
}
function oc(t, { step: a = 0, timeMs: n = null } = {}) {
  const e = Array.isArray(t == null ? void 0 : t.steps) ? t.steps : [], s = Math.max(0, Math.min(e.length, Math.floor(Number(a) || 0))), r = n != null && s < e.length ? [s] : [], l = [...Array(s).keys(), ...r], m = [];
  for (const c of l)
    for (const i of e[c] || [])
      i.mediaCmd && m.push({
        stepIndex: c,
        targetId: i.targetId,
        spid: i.spid,
        ...i.mediaCmd
      });
  return m;
}
function fc(t, { step: a = 0, timeMs: n = null } = {}) {
  const e = Array.isArray(t == null ? void 0 : t.steps) ? t.steps : [], s = Math.max(0, Math.min(e.length, Math.floor(Number(a) || 0))), r = n != null && s < e.length ? [s] : [], l = [...Array(s).keys(), ...r], m = [];
  for (const c of l)
    for (const i of e[c] || [])
      for (const f of i.audio || [])
        m.push({
          stepIndex: c,
          targetId: i.targetId,
          spid: i.spid,
          ...f
        });
  return m;
}
function dc(t = {}) {
  const { root: a, animation: n, width: e, height: s, onStateChange: r, onUnsupportedEffect: l, onMediaCommand: m } = t;
  if (!a || typeof a.querySelector != "function")
    throw new TypeError("createSlidePlayer requires an SVG root element");
  if (!n || !Array.isArray(n.steps) || !Array.isArray(n.targets))
    throw new TypeError("createSlidePlayer requires parsed slide animation data");
  if (!(Number(e) > 0) || !(Number(s) > 0))
    throw new TypeError("createSlidePlayer requires positive slide dimensions");
  const c = new Map((n.targets || []).map((V) => [V.targetId, V])), i = (n.steps || []).map(
    (V) => V.map((K) => {
      var h;
      if (!Ca(K)) return K;
      const ht = c.get(K.targetId) || K, ot = $n(Mn(a, ht), (h = K.iterate) == null ? void 0 : h.type);
      return ot.length > 1 ? { ...K, iterate: { ...K.iterate, unitCount: ot.length } } : K;
    })
  ), f = { ...n, steps: i }, o = n.steps.length;
  let x = 0, d = !1, y = !1, u = 0, p = !1, w = !1;
  const A = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), M = () => r == null ? void 0 : r({ currentStep: x, stepCount: o, busy: d }), v = (V) => !y && V === u;
  function N(V) {
    return new Promise((K) => {
      const ht = { resolve: K };
      ht.timer = setTimeout(() => {
        b.delete(ht), K();
      }, V), b.add(ht);
    });
  }
  function S() {
    for (const V of b)
      clearTimeout(V.timer), V.resolve();
    b.clear();
  }
  function B() {
    for (const V of A) V.cancel();
    A.clear();
  }
  function F(V, K) {
    for (const ht of V)
      Rn(a, ht) && (ht.style.visibility = K ? "visible" : "hidden");
  }
  function L(V) {
    V.getAnimations().forEach((K) => K.cancel()), V.style.opacity = "", V.style.clipPath = "", V.style.maskImage = "", V.style.transform = "", V.style.translate = "", V.style.rotate = "", V.style.scale = "", V.style.transformBox = "", V.style.transformOrigin = "";
  }
  function j(V) {
    var K, ht;
    for (const ot of c.values()) {
      const h = Mn(a, ot), H = V.get(ot.targetId);
      if (!H || !h.length) continue;
      const z = Array.isArray((K = H.iterate) == null ? void 0 : K.unitProgress) ? H.iterate.unitProgress : null, k = z ? $n(h, (ht = H.iterate) == null ? void 0 : ht.type) : null;
      for (const R of h) {
        if (!Rn(a, R)) continue;
        L(R);
        for (const Y of R.querySelectorAll("text, tspan"))
          Y.style.opacity !== "" && (Y.style.opacity = "");
        R.style.visibility = H.visible ? "visible" : "hidden", R.style.opacity = z || H.opacity >= 1 ? "" : String(H.opacity), R.style.clipPath = H.clipPath || "", R.style.maskImage = H.maskImage || "", R.style.translate = H.translateX || H.translateY ? T(H.translateX, H.translateY) : "";
        const $ = Number(H.scaleX ?? 1), U = Number(H.scaleY ?? 1), X = Number(H.rotate ?? 0);
        if ($ !== 1 || U !== 1 || X !== 0) {
          const Y = q(R);
          Y ? R.style.transformOrigin = `${Y.x}px ${Y.y}px` : (R.style.transformBox = "fill-box", R.style.transformOrigin = "center");
        }
        R.style.scale = $ === 1 && U === 1 ? "" : `${$} ${U}`, R.style.rotate = X ? `${X}deg` : "";
      }
      if (k)
        for (let R = 0; R < k.length; R += 1) {
          const $ = z[R] ?? 1;
          k[R].style.opacity = $ >= 1 ? "" : String($);
        }
    }
  }
  function g(V, { ignoreExits: K = !1, ignorePaths: ht = !1 } = {}) {
    j(
      Ea(f, { step: V, ignoreExits: K, ignorePaths: ht })
    );
  }
  function P(V) {
    if (y) throw new Error("slide player already disposed");
    if (typeof V != "number" || !Number.isFinite(V))
      throw new TypeError("sampleAt requires a finite time in milliseconds");
    j(
      Ea(f, {
        step: x,
        timeMs: V,
        ignoreExits: p,
        ignorePaths: w
      })
    );
  }
  function I() {
    y || (u += 1, S(), B(), d = !1, g(x, {
      ignoreExits: p,
      ignorePaths: w
    }), M());
  }
  function E(V, K = {}) {
    p = !!K.ignoreExits, w = !!K.ignorePaths, g(V, K), x = V, M();
  }
  function Z(V, K = {}) {
    if (y) throw new Error("slide player already disposed");
    if (!Number.isInteger(V) || V < 0 || V > o)
      throw new RangeError(`step ${V} is out of range (0..${o})`);
    I(), E(V, K);
  }
  function T(V = 0, K = 0) {
    return `${V * Number(e)}px ${K * Number(s)}px`;
  }
  function q(V) {
    var ht, ot;
    try {
      const h = (ht = V.getBBox) == null ? void 0 : ht.call(V);
      if (h && h.width > 0 && h.height > 0)
        return { x: h.x + h.width / 2, y: h.y + h.height / 2 };
    } catch {
    }
    const K = (ot = V.querySelector) == null ? void 0 : ot.call(V, "clipPath rect, clipPath > rect");
    if (K) {
      const h = Number(K.getAttribute("x")) || 0, H = Number(K.getAttribute("y")) || 0, z = Number(K.getAttribute("width")) || 0, k = Number(K.getAttribute("height")) || 0;
      if (z > 0 && k > 0) return { x: h + z / 2, y: H + k / 2 };
    }
    return null;
  }
  async function D(V, K) {
    const ht = await Promise.allSettled(V.map((h) => h.finished));
    if (V.forEach((h) => A.delete(h)), !v(K)) return !1;
    const ot = ht.find((h) => h.status === "rejected");
    if (ot) throw ot.reason;
    return !0;
  }
  async function C(V, K, { duration: ht, iterations: ot, token: h }) {
    const H = Math.max(1, Math.min(Un, Number(K.duration) || ht)), z = K.keyframes.map((R) => ({ at: Math.min(1, Math.max(0, R.at)), value: R.value })).sort((R, $) => R.at - $.at), k = z.at(-1).value;
    for (let R = 0; R < ot; R += 1) {
      let $ = 0;
      for (const X of z) {
        const O = Math.round(X.at * H);
        if (O > $ && (await N(O - $), $ = O), !v(h)) return;
        F(V, X.value === "visible");
      }
      const U = H - $;
      if (U > 0 && await N(U), !v(h)) return;
    }
    F(V, k === "visible");
  }
  function tt(V, K) {
    for (const ht of V)
      Rn(a, ht) && (ht.style.maskImage = K || "");
  }
  async function Q(V, K, { duration: ht, iterations: ot, token: h }) {
    const H = K.presetClass === "exit";
    for (let z = 0; z < ot; z += 1) {
      let k = 0;
      for (let $ = 0; $ <= Yt; $ += 1) {
        const U = Math.round($ / Yt * ht);
        if (U > k && (await N(U - k), k = U), !v(h)) return;
        const X = rn($ / Yt);
        tt(V, zs(K.filter, H ? 1 - X : X, K.targetId));
      }
      const R = ht - k;
      if (R > 0 && await N(R), !v(h)) return;
    }
  }
  function J(V, K, { iterations: ht, token: ot }) {
    return new Promise((h) => {
      const H = da(K), z = Math.max(1, H * ht), k = performance.now();
      let R = 0;
      const $ = () => {
        for (const O of V) O.style.opacity = "";
      }, U = () => {
        R && cancelAnimationFrame(R), $(), h();
      }, X = (O) => {
        if (!v(ot)) {
          R && cancelAnimationFrame(R), $(), h();
          return;
        }
        const Y = Math.min(z, O - k), et = ht > 1 ? Y % H : Y;
        for (let at = 0; at < V.length; at += 1) {
          const rt = Hs(K, at, et);
          V[at].style.opacity = rt >= 1 ? "" : String(rt);
        }
        if (Y >= z) {
          U();
          return;
        }
        R = requestAnimationFrame(X);
      };
      R = requestAnimationFrame(X);
    });
  }
  async function dt(V, K) {
    var rt, yt;
    if (!v(K)) return;
    if (V.mediaCmd) {
      m == null || m({ stepIndex: x, targetId: V.targetId, spid: V.spid, ...V.mediaCmd });
      return;
    }
    const ht = c.get(V.targetId) || V, ot = Mn(a, ht);
    if (!ot.length) return;
    const h = na(V), H = Fa(V), z = V.motion || {};
    V.repeatIndefinite && (l == null || l({ effect: V, reason: "Indefinite repeat is not simulated; playing once" })), (rt = z.unresolved) != null && rt.length && (l == null || l({ effect: V, reason: `Unresolved motion coordinate: ${z.unresolved.join(", ")}` }));
    const k = (_, W, nt) => {
      const ct = _.animate(W, nt);
      return A.add(ct), ct;
    }, R = (_) => {
      for (const W of _)
        A.delete(W), W.cancel();
    }, $ = Pa(V);
    if ($) {
      l == null || l({ effect: V, reason: $ }), V.presetClass === "entr" && F(ot, !0), V.presetClass === "exit" && F(ot, !1);
      return;
    }
    const U = Gn(V);
    if (U && V.presetClass !== "entr" && V.presetClass !== "exit") {
      await C(ot, U, { duration: h, iterations: H, token: K });
      return;
    }
    if (V.presetClass === "path" && Sa(V)) {
      const _ = Sa(V), W = 24, nt = [];
      for (let ft = 0; ft <= W; ft += 1) {
        const it = ft / W, gt = Ws(V, Us(it, _.accel, _.decel));
        nt.push({ translate: T(gt.x, gt.y), offset: it });
      }
      const ct = ot.map((ft) => k(ft, nt, { duration: h, iterations: H, easing: "linear", fill: "forwards" }));
      if (!await D(ct, K) || !v(K)) return;
      R(ct);
      return;
    }
    const X = V.presetClass === "entr", O = V.filter || "", Y = O.includes("fade");
    F(ot, !0);
    const et = $n(ot, (yt = V.iterate) == null ? void 0 : yt.type);
    if (Ca(V) && et.length > 1) {
      F(ot, !0);
      for (const _ of et) _.style.opacity = "0";
      if (await J(et, V, { iterations: H, token: K }), !v(K)) return;
      F(ot, X);
      return;
    }
    if (h <= 10 || X && V.presetId === "1") {
      F(ot, X), tt(ot, null);
      return;
    }
    if (Zs(O)) {
      if (await Q(ot, V, { duration: h, iterations: H, token: K }), !v(K)) return;
      F(ot, X), tt(ot, null);
      return;
    }
    const at = ot.map((_) => {
      const W = getComputedStyle(_).opacity, nt = ln(O, X ? 0 : 1, X) ?? "none", ct = ln(O, X ? 1 : 0, X) ?? "none", ft = X ? [
        { opacity: Y ? 0 : W, translate: T(z.fromX, z.fromY), clipPath: nt },
        { opacity: W, translate: T(z.toX, z.toY), clipPath: ct }
      ] : [
        { opacity: W, translate: T(z.fromX, z.fromY), clipPath: nt },
        { opacity: Y ? 0 : W, translate: T(z.toX, z.toY), clipPath: ct }
      ];
      return k(_, ft, {
        duration: h,
        iterations: H,
        easing: X ? "ease-out" : "ease-in",
        fill: "forwards"
      });
    });
    await D(at, K) && v(K) && (R(at), F(ot, X));
  }
  async function wt() {
    if (y) throw new Error("slide player already disposed");
    if (d || x >= o) return !1;
    const V = ++u;
    d = !0, M();
    const K = i[x] || [], ht = async ({ effect: ot, start: h }) => {
      h > 0 && await N(h), v(V) && await dt(ot, V);
    };
    try {
      return await Promise.all(cn(K).map(ht)), v(V) ? (x += 1, g(x, {
        ignoreExits: p,
        ignorePaths: w
      }), M(), !0) : !1;
    } catch (ot) {
      if (v(V))
        throw u += 1, S(), B(), d = !1, M(), ot;
      return !1;
    } finally {
      v(V) && (d = !1, M());
    }
  }
  function mt() {
    Z(o, { ignoreExits: !0, ignorePaths: !0 });
  }
  function pt() {
    y || (I(), y = !0);
  }
  return {
    get stepCount() {
      return o;
    },
    get currentStep() {
      return x;
    },
    get busy() {
      return d;
    },
    playStep: wt,
    seekStep: Z,
    sampleAt: P,
    showStatic: mt,
    cancel: I,
    dispose: pt
  };
}
const xc = Object.freeze({
  ArrowRight: "next",
  ArrowDown: "next",
  ArrowLeft: "prev",
  ArrowUp: "prev"
});
function yc(t, a = {}) {
  const { enabled: n = !0, targetIsEditable: e = !1, shouldHandle: s } = a;
  return !n || !t || typeof t.key != "string" || t.repeat || t.ctrlKey || t.metaKey || t.altKey || t.shiftKey || t.defaultPrevented || t.isComposing || t.keyCode === 229 || e || typeof s == "function" && !s() ? null : t.key;
}
function hc(t, a = {}) {
  const n = yc(t, a);
  return n ? xc[n] ?? null : null;
}
function pc(t) {
  if (!t || typeof t != "object") return !1;
  const a = t.nodeType === 3 ? t.parentElement : t;
  return a ? typeof a.closest == "function" ? !!a.closest("input, textarea, select, [contenteditable], [role='textbox']") : !!a.isContentEditable : !1;
}
function uc(t = {}) {
  const { target: a, enabled: n = !0, shouldHandle: e, onNext: s, onPrev: r } = t, l = a ?? (typeof document < "u" ? document : null);
  if (!l || typeof l.addEventListener != "function")
    throw new Error("[ppt-sdk] createKeyboardNavigation requires a DOM event target");
  let m = n;
  const c = (i) => {
    const f = hc(i, {
      enabled: m,
      targetIsEditable: pc(i.target),
      shouldHandle: e
    });
    f && (i.preventDefault(), f === "next" ? s == null || s() : r == null || r());
  };
  return l.addEventListener("keydown", c), {
    setEnabled(i) {
      m = !!i;
    },
    get enabled() {
      return m;
    },
    dispose() {
      l.removeEventListener("keydown", c);
    }
  };
}
function gc(t) {
  var e;
  const a = Array.isArray((e = t == null ? void 0 : t.animation) == null ? void 0 : e.steps) ? t.animation.steps : [], n = /* @__PURE__ */ new Set();
  for (const s of a)
    for (const r of s || [])
      for (const l of r.audio || [])
        l != null && l.part && n.add(l.part);
  return Array.from(n);
}
function wc(t) {
  var s;
  const a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), e = { line: a, word: n };
  if (!t || typeof DOMParser > "u") return e;
  try {
    const r = new DOMParser().parseFromString(t, "image/svg+xml");
    if (((s = r.documentElement) == null ? void 0 : s.localName) === "parsererror") return e;
    for (const l of r.querySelectorAll('[data-source="slide"][data-spid]')) {
      const m = l.getAttribute("data-spid");
      if (m === null) continue;
      const c = Array.from(l.querySelectorAll("text"));
      a.set(m, c.length);
      let i = 0;
      for (const f of c) {
        const o = Array.from(f.querySelectorAll("tspan"));
        if (o.length)
          for (const x of o) i += mn(x.textContent || "").length;
        else
          i += mn(f.textContent || "").length;
      }
      n.set(m, i);
    }
  } catch {
    return { line: /* @__PURE__ */ new Map(), word: /* @__PURE__ */ new Map() };
  }
  return e;
}
const Ac = 2, Vs = 24, bc = 48, vc = 2;
function Wc() {
  return { open: Lc, createKeyboardNavigation: uc };
}
async function Lc(t, a = {}) {
  var N, S, B;
  const n = a.signal;
  if (n != null && n.aborted) throw Ga(n);
  const e = await js(Ec(t), {
    // 惰性解析：只建索引，页在 renderSlide 时才解析并缓存（并发去重）
    lazy: !0
  });
  if (n != null && n.aborted) throw Ga(n);
  const s = Math.max(0, Math.floor(e.slideCount ?? ((N = e.slides) == null ? void 0 : N.length) ?? 0)), r = ((S = e.size) == null ? void 0 : S.width) ?? 0, l = ((B = e.size) == null ? void 0 : B.height) ?? 0;
  if (s <= 0) throw new Error("PPTX 中没有幻灯片");
  if (!(r > 0) || !(l > 0)) throw new Error("PPTX 未声明页面尺寸");
  let m = !1;
  const c = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = -1, w = null;
  const A = a.media === !1 || typeof document > "u" ? null : tc(e, {
    onFrame: () => {
      w && w();
    },
    // ⭐ R136：直接透传，未指定时由运行时默认 `auto`（hover 才画）。
    //    哪些媒体根本不该有控件由下面的 `suppressControls`（z-order 覆盖判据）决定，
    //    SDK 自己对齐 Office，不把开关丢给宿主。
    controls: a.mediaControls
  });
  function b(F, L, j, g) {
    var T, q, D, C, tt, Q, J;
    const { animationStep: P, animationTimeMs: I } = g;
    if (P == null) return;
    const E = Math.max(0, Math.floor(Number(P) || 0));
    u.set(F, E);
    const Z = I === void 0 ? null : I;
    for (const dt of oc(L == null ? void 0 : L.animation, { step: E, timeMs: Z })) {
      const wt = `${F}:${dt.stepIndex}:${dt.spid}:${dt.raw}`;
      if (y.has(wt)) continue;
      y.set(wt, !0);
      const mt = j.find((pt) => String(pt.spid) === String(dt.spid));
      if (!mt) {
        (q = (T = e.diagnostics) == null ? void 0 : T.add) == null || q.call(T, {
          code: "media.command-target-missing",
          severity: "warn",
          scope: { slide: F, spid: dt.spid },
          message: `媒体命令 ${dt.raw} 找不到 spid=${dt.spid} 对应的媒体`
        });
        continue;
      }
      if (dt.action === "pause" || dt.action === "stop") {
        A.pause(mt.id), dt.action === "stop" && A.seek(mt.id, 0);
        continue;
      }
      if (dt.action === "togglePause") {
        A.state(mt.id).playing ? A.pause(mt.id) : A.play(mt.id);
        continue;
      }
      if (dt.action === "play" || dt.action === "playFrom") {
        (D = A.reveal) == null || D.call(A), Promise.resolve(A.play(mt.id)).then(() => {
          dt.action === "playFrom" && dt.seconds > 0 && A.seek(mt.id, dt.seconds);
        });
        continue;
      }
      (tt = (C = e.diagnostics) == null ? void 0 : C.add) == null || tt.call(C, {
        code: "media.command-unsupported",
        severity: "warn",
        scope: { slide: F, spid: dt.spid },
        message: `未支持的媒体命令 ${dt.raw}`
      });
    }
    for (const dt of fc(L == null ? void 0 : L.animation, { step: E, timeMs: Z })) {
      const wt = `${F}:${dt.stepIndex}:audio:${dt.part}`;
      if (!y.has(wt)) {
        if (y.set(wt, !0), typeof A.playSound != "function") {
          (J = (Q = e.diagnostics) == null ? void 0 : Q.add) == null || J.call(Q, {
            code: "animation.audio-no-runtime",
            severity: "warn",
            scope: { slide: F, part: dt.part },
            message: "媒体运行时不支持动画音效"
          });
          continue;
        }
        Promise.resolve(A.playSound(dt)).then((mt) => {
          var pt, V, K, ht;
          mt && mt.routed === "failed" && ((V = (pt = e.diagnostics) == null ? void 0 : pt.add) == null || V.call(pt, {
            code: "animation.audio-not-routed",
            severity: "warn",
            scope: { slide: F, part: dt.part },
            message: "动画音效未能接入汇总轨，远端将听不到这一支声音"
          })), mt && mt.ok === !1 && ((ht = (K = e.diagnostics) == null ? void 0 : K.add) == null || ht.call(K, {
            code: "animation.audio-play-failed",
            severity: "warn",
            scope: { slide: F, part: dt.part },
            message: `动画音效起播失败：${mt.reason}`
          }));
        }).catch((mt) => {
          var pt, V;
          (V = (pt = e.diagnostics) == null ? void 0 : pt.add) == null || V.call(pt, {
            code: "animation.audio-play-failed",
            severity: "warn",
            scope: { slide: F, part: dt.part },
            message: String((mt == null ? void 0 : mt.message) || mt)
          });
        });
      }
    }
  }
  function M(F, L, j, g) {
    var D;
    const P = `${F}:${L}:${j}`;
    if (d.has(P)) return;
    d.add(P);
    const I = Array.isArray((D = g.animation) == null ? void 0 : D.steps) ? g.animation.steps.length : 0, E = [];
    for (let C = j + 1; C <= Math.min(I, j + 1); C += 1) E.push(C);
    if (!E.length) return;
    const Z = (C) => {
      typeof requestIdleCallback == "function" ? requestIdleCallback(C, { timeout: 2e3 }) : setTimeout(C, 80);
    };
    let T = 0;
    const q = async () => {
      if (m || T >= E.length) return;
      const C = E[T];
      T += 1;
      try {
        await v.renderSlide(F, {
          scale: L,
          animationStep: C,
          animationTimeMs: 0,
          activate: !1,
          prewarm: !0
        });
      } catch {
      }
      Z(q);
    };
    Z(q);
  }
  const v = {
    slideCount: s,
    slideWidth: r,
    slideHeight: l,
    /**
     * 资源账目（R9.2「可观测账目放在实例上」）——透传引擎的 `resourceStats()`。
     *
     * 为什么薄适配层也要暴露：白板唯一能碰到的对象就是这个返回值，不暴露的话
     * 「换文档 / 关窗口之后 part 缓存到底有没有放掉」只能靠猜。它是 **只读诊断口**，
     * 不改变任何渲染语义；引擎没有该能力时返回 null（不抛错，诊断不该拖垮主流程）。
     */
    resourceStats() {
      var F;
      return ((F = e.resourceStats) == null ? void 0 : F.call(e)) ?? null;
    },
    /**
     * R94：媒体（视频 / 音频）。老契约没有这个字段，宿主判空即可（向后兼容）。
     *
     * 形状与白板 `PlaybackCapability` 对齐：`isPlaying()` ↔ `state().playing`、
     * `setPlaying(b)` ↔ `play()/pause()`。
     */
    media: A && {
      list: (F) => A.list(F),
      play: (F = null) => A.play(F),
      pause: (F = null) => A.pause(F),
      seek: (F, L) => A.seek(F, L),
      setMuted: (F) => A.setMuted(F),
      state: (F = null) => A.state(F),
      /**
       * R102：帧内控件的指针入口（可选）。宿主把点击/移动的 **slide 逻辑坐标** 转进来，
       * 返回 true = 被控件消费，宿主就别再把它当窗口手势或动画点击处理。
       * 不转也行 —— 控件照常显示，只是不能点（远端观看 / 纯展示场景）。
       */
      hitTest: (F) => A.hitTest(F),
      pointer: (F) => A.pointer(F),
      /**
       * R103：元素句柄与音频出口（可选）。宿主拿它们把 PPT 的声音接进自己的上行：
       *   · `elements()` —— 当前页活着的 `<video>` / `<audio>`（延迟建，配合 `onElements`）
       *   · `onElements(cb)` —— 元素集合变化（延迟加载 / 翻页 / 销毁）时回调，销毁时给 `[]`
       *   · `createAudioTrack({ audioContext })` —— 页内素材**汇总成一条轨**（一个窗口一个
       *     上行实例，翻页不换轨 ⇒ 不 renegotiation）
       */
      elements: () => A.elements(),
      onElements: (F) => A.onElements(F),
      createAudioTrack: (F) => A.createAudioTrack(F),
      /**
       * R104：翻页（或开文档）时**问一次**这一页的音频全貌
       * ⇒ `{ hasMedia, kinds, elements, track }`。
       *
       * ⭐ 与 `elements()` 的区别：`hasMedia` 取自**解析期元数据**，不依赖这一页画过没、
       * 也不依赖元素延迟建了没 —— 宿主可以**在第一帧出来之前**就决定要不要开音频上行，
       * 不必订阅 `onElements` 等元素冒出来。
       * ⭐ R125：这份元数据现在也包含「会随点击步起播的动画音效」⇒ 纯音效课件
       * （没有音视频对象）同样会建汇总轨，否则音效连入轨的落点都不存在。
       *
       * ⛔ `track` 恒等同一条（文档级），翻页不换轨 ⇒ 不 renegotiation。
       *
       * @param {number} index 页号（必填：渲染器不跟踪「当前页」）
       * @returns {Promise<{slideIndex:number,hasMedia:boolean,hasAnimationAudio:boolean,kinds:string[],elements:Array,track:MediaStreamTrack|null}>}
       */
      async pageInfo(F) {
        if (!Number.isInteger(F) || F < 0 || F >= s)
          throw new RangeError(`slide ${F} 越界：共 ${s} 页`);
        const L = await e.getSlide(F);
        return A.pageInfo(
          F,
          Array.isArray(L == null ? void 0 : L.media) ? L.media : [],
          gc(L)
        );
      }
    },
    /**
     * R94：引擎有新视频帧 ⇒ 请宿主重画当前页（返回退订函数）。
     *
     * 宿主接到后只要调一次「按当前页 + 当前比例再请求一次呈现」即可——
     * 白板的 `PaintLoop` 本来就会合并请求、只提交最新那份，30fps 照样稳。
     */
    onFrame(F) {
      return typeof F != "function" ? () => {
      } : (w = F, () => {
        w === F && (w = null);
      });
    },
    /**
     * 这一页的动画全貌（R107）：步数 + **每一步的触发元信息** + 初始隐藏对象 + 目标清单。
     *
     * 白板要「下一步」得先知道总步数；要知道「这一步该等用户点击还是 delay 到了自动
     * 推进」还得知道每步的触发类型 / 延迟 / 时长。这些都只有解析结果知道 —— 让调用方
     * 去猜「步数是不是等于形状数」或「是不是一律等点击」都会错。
     *
     * ⛔ `stepCount` 是老字段，位置与语义不变（宿主判空 / 取步数的老代码不受影响）。
     *
     * @returns {Promise<{stepCount:number, initialHidden:string[], targets:Array<object>,
     *   steps:Array<{index:number, trigger:string, delay:number, duration:number,
     *   targetIds:string[], effects:Array<object>}>}>}
     */
    async slideAnimation(F) {
      var I, E;
      if (m) throw new Error("ppt document already disposed");
      if (!Number.isInteger(F) || F < 0 || F >= s)
        throw new RangeError(`slide ${F} 越界：共 ${s} 页`);
      const L = await e.getSlide(F), j = L == null ? void 0 : L.animation, g = Array.isArray(j == null ? void 0 : j.steps) ? j.steps : [];
      let P = j;
      if (g.some((Z) => Z.some((T) => T == null ? void 0 : T.iterate)))
        try {
          const Z = wc(Bn(L, e.defs));
          Z.line.size && (P = {
            ...j,
            steps: g.map((T) => T.map((q) => {
              var tt;
              const D = (tt = q.iterate) != null && tt.type && q.iterate.type !== "lt" ? Z.word : Z.line, C = q != null && q.iterate ? D.get(String(q.spid)) : 0;
              return C > 1 ? { ...q, iterate: { ...q.iterate, unitCount: C } } : q;
            }))
          });
        } catch (Z) {
          (E = (I = e.diagnostics) == null ? void 0 : I.add) == null || E.call(I, {
            code: "animation.unit-count-probe-failed",
            severity: "warn",
            scope: { slide: F },
            message: `逐单元步时长探测失败：${String((Z == null ? void 0 : Z.message) || Z)}`
          });
        }
      return {
        stepCount: g.length,
        initialHidden: Array.isArray(j == null ? void 0 : j.initialHidden) ? j.initialHidden : [],
        targets: Array.isArray(j == null ? void 0 : j.targets) ? j.targets : [],
        steps: Um(P)
      };
    },
    async renderSlide(F, L = {}) {
      if (m) throw new Error("ppt document already disposed");
      if (!Number.isInteger(F) || F < 0 || F >= s)
        throw new RangeError(`slide ${F} 越界：共 ${s} 页`);
      const { scale: j = 1, signal: g, animationStep: P, animationTimeMs: I, activate: E = !0 } = L;
      if (g != null && g.aborted) throw Ga(g);
      const Z = await e.getSlide(F);
      if (m) throw new Error("ppt document already disposed");
      const T = Array.isArray(Z.media) ? Z.media : [], q = new Set(
        T.filter((H) => H.kind === "video" && H.coveredByLaterShape).map((H) => H.id)
      );
      if (A && E) {
        A.setActive(F, T);
        const H = P == null ? null : Math.max(0, Math.floor(Number(P) || 0)), z = u.get(F), k = p !== F, R = !k && H !== null && z !== void 0 && H < z, $ = H === 0 && (k || z !== void 0 && z > 0);
        if (p = F, R || $)
          for (const U of y.keys()) {
            const X = U.split(":");
            X[0] === String(F) && Number(X[1]) >= (H ?? 0) && y.delete(U);
          }
        R ? u.set(F, H) : b(F, Z, T, L);
      }
      const D = P != null, C = I != null, tt = Number(I);
      if (C && (!Number.isFinite(tt) || tt < 0))
        throw new TypeError(`animationTimeMs 需要非负有限毫秒数，收到 ${String(I)}`);
      const Q = D ? Math.max(0, Math.floor(Number(P) || 0)) : null, dt = Q !== null && (!C || bn(Z.animation, Q)) ? Q : null, wt = () => Bn(Z, e.defs), mt = A && T.length ? Wm(D ? Z.animation : null, T, {
        step: Math.max(0, Math.floor(Number(P) || 0)),
        timeMs: C ? tt : null,
        width: r,
        height: l
      }) : null;
      async function pt() {
        var W, nt, ct, ft, it, gt, ut;
        const H = T.filter((At) => At.kind === "video" && At.spid != null).map((At) => String(At.spid));
        if (!H.length) return null;
        const z = Array.isArray((W = Z.animation) == null ? void 0 : W.steps) && Z.animation.steps.length > 0;
        let k = null;
        if (D && z ? (Wa(
          c,
          F,
          j,
          Z,
          P,
          C ? tt : null,
          wt,
          r,
          l,
          !0
        ), k = ((nt = c.get(`${F}:${j}`)) == null ? void 0 : nt.root) || null) : k = Fc(f, `${F}:${j}`, wt(), vc), !k) return null;
        const R = _c(k, H);
        if (!R)
          return o.has(F) || (o.add(F), (ft = (ct = e.diagnostics) == null ? void 0 : ct.add) == null || ft.call(ct, {
            code: "media.zorder-fallback",
            severity: "warn",
            scope: { slide: F },
            message: "媒体形状嵌在组合内（或顶层找不到 spid），本页退回「视频画在最上层」链路，遮挡关系可能与 Office 不同"
          })), null;
        const $ = C && Q !== null && !bn(Z.animation, Q), U = $ && Q < Z.animation.steps.length ? Z.animation.steps[Q] : null, X = /* @__PURE__ */ new Set();
        for (const At of U || []) {
          const bt = String(At.targetId ?? "");
          /^\d+$/.test(bt) && X.add(bt);
        }
        const O = $ ? Ea(Z.animation, { step: Q, timeMs: tt }) : null, Y = $ ? Sc(Z.elements) : null, et = [];
        for (const At of R.segments) {
          const bt = [];
          for (const Lt of At.nodes) {
            const Ft = ((it = Lt.getAttribute) == null ? void 0 : it.call(Lt, "data-source")) === "slide" && X.has(String(Lt.getAttribute("data-spid") || "")), Zt = bt.at(-1);
            Zt && Zt.dyn === Ft ? Zt.nodes.push(Lt) : bt.push({ dyn: Ft, nodes: [Lt] });
          }
          for (const Lt of bt) {
            if (Lt.dyn) {
              if (!(a.canvasEffects !== !1 && !!Y && Lt.nodes.every((It) => {
                var ea;
                const Bt = String(((ea = It.getAttribute) == null ? void 0 : ea.call(It, "data-spid")) || "");
                return Y.has(Bt) && Vm(O == null ? void 0 : O.get(Bt));
              }))) {
                x.has(F) || (x.add(F), (ut = (gt = e.diagnostics) == null ? void 0 : gt.add) == null || ut.call(gt, {
                  code: "animation.canvas-effect-fallback",
                  severity: "warn",
                  scope: { slide: F, step: Q },
                  message: "该步含 maskImage / iterate / 非 inset 裁剪或缺少形状包围盒，dyn 段退回逐帧 SVG 解码"
                })), et.push({ kind: "svg", markup: qe(R, { nodes: Lt.nodes }) });
                continue;
              }
              for (const It of Lt.nodes) {
                const Bt = String(It.getAttribute("data-spid")), ea = `${F}:${j}:d:${Ze([It], !1)}`, Gt = i.get(ea) || null;
                et.push({
                  kind: "effect",
                  key: ea,
                  cached: Gt,
                  // 命中缓存时别再深拷贝整棵节点；canvas 引用也同步冻结，避免
                  // 后续并发帧淘汰缓存后，本帧突然又没有 markup 可解码。
                  markup: Gt ? null : Cc(R, [It]),
                  rect: Y.get(Bt),
                  state: (O == null ? void 0 : O.get(Bt)) || null
                });
              }
              continue;
            }
            const Ft = `${F}:${j}:s:${Ze(Lt.nodes, !0)}`, Zt = i.get(Ft) || null;
            et.push({
              kind: "raster",
              key: Ft,
              cached: Zt,
              markup: Zt ? null : qe(R, { nodes: Lt.nodes })
            });
          }
          At.mediaSpid && et.push({
            kind: "media",
            items: (mt || []).filter((Lt) => String(Lt.spid) === At.mediaSpid)
          });
        }
        const at = [];
        for (const At of et) {
          if (At.kind === "svg") {
            at.push({ markup: At.markup });
            continue;
          }
          if (At.kind === "media") {
            at.push({
              paint: (Lt, Ft) => A.paintInto(Lt, {
                slideIndex: F,
                media: T,
                items: At.items,
                width: Ft.width,
                height: Ft.height,
                scale: Ft.scale,
                animated: D,
                activate: E,
                plateStep: null,
                phase: "all",
                skipPlate: !0,
                suppressControls: q
              })
            });
            continue;
          }
          let bt = At.cached || i.get(At.key);
          if (!bt) {
            const Lt = await ja(At.markup, g);
            for (bt = document.createElement("canvas"), bt.width = Math.max(1, Math.round(r * j)), bt.height = Math.max(1, Math.round(l * j)), bt.getContext("2d").drawImage(Lt, 0, 0, bt.width, bt.height), i.set(At.key, bt); i.size > bc; )
              i.delete(i.keys().next().value);
          }
          At.kind === "effect" ? at.push({
            paint: (Lt, Ft) => Ym(Lt, bt, At.state, {
              rect: At.rect,
              logicalWidth: r,
              logicalHeight: l,
              scale: Ft.scale,
              canvasWidth: Ft.width,
              canvasHeight: Ft.height
            })
          }) : at.push({ canvas: bt });
        }
        const rt = new Set(
          R.segments.map((At) => At.mediaSpid).filter(Boolean)
        ), yt = (mt || []).filter(
          (At) => At.kind === "audio" || !rt.has(String(At.spid))
        ), _ = yt.length ? (At, bt) => A.paintInto(At, {
          slideIndex: F,
          media: T,
          items: yt,
          width: bt.width,
          height: bt.height,
          scale: bt.scale,
          animated: D,
          activate: E,
          plateStep: null,
          phase: "controls",
          skipPlate: !0,
          suppressControls: q
        }) : void 0;
        return { layers: at, decorate: _ };
      }
      let V = null, K = null, ht = null, ot = null, h = !1;
      if (A && T.length) {
        const H = await pt();
        H && (K = H.layers, ot = H.decorate, h = !0);
      }
      if (!h) {
        if (ht = A && T.length && (!D || dt !== null) ? A.plateFor(F, j, dt) : null, D && C && !ht && !bn(Z.animation, Q)) {
          Wa(c, F, j, Z, P, tt, wt, r, l, !0);
          const z = c.get(`${F}:${j}`);
          z && (K = await jc(z, Q, Z.animation, g));
        }
        ht && D && Wa(c, F, j, Z, P, C ? tt : null, wt, r, l, !0), V = K || ht ? null : D ? Wa(c, F, j, Z, P, C ? tt : null, wt, r, l) : wt(), D && !C && c.has(`${F}:${j}`) && Mc(c, F, j, Z, e.diagnostics), ot = A && T.length ? (z, k) => A.paintInto(z, {
          slideIndex: F,
          media: T,
          animated: D,
          ...k,
          activate: E,
          plateStep: dt,
          ...mt ? { items: mt } : {},
          suppressControls: q
        }) : void 0;
      }
      if (h && D && !C && !L.prewarm && M(F, j, Q, Z), L.prewarm) return null;
      if (g != null && g.aborted) throw Ga(g);
      return Pr(V, {
        width: r,
        height: l,
        scale: j,
        ...ht ? { plate: ht } : {},
        ...K ? { layers: K } : {},
        ...ot ? { decorate: ot } : {},
        ...g ? { signal: g } : {}
      });
    },
    dispose() {
      var F;
      m || (m = !0, w = null, A == null || A.dispose(), kc(c), i.clear(), f.clear(), (F = e.dispose) == null || F.call(e));
    }
  };
  return v;
}
function Wa(t, a, n, e, s, r, l, m, c, i = !1) {
  const f = e == null ? void 0 : e.animation;
  if (!f || !Array.isArray(f.steps) || !f.steps.length)
    return l();
  const o = Rc(t, a, n, e, f, l, m, c);
  if (!o) return l();
  const x = Math.max(0, Math.min(Math.floor(Number(s) || 0), o.player.stepCount));
  return o.player.seekStep(x), r !== null && o.player.sampleAt(r), i ? null : o.root.outerHTML;
}
function Rc(t, a, n, e, s, r, l, m) {
  var d;
  const c = `${a}:${n}`, i = t.get(c);
  if (i) return i;
  const f = document.createElement("div");
  f.innerHTML = r();
  const o = f.firstElementChild;
  if (!o) return null;
  const x = {
    key: c,
    root: o,
    // 分层光栅的静态段缓存：key = `${step}:${segmentIndex}` → 已光栅的 canvas。
    // 只存静态段；动态段每帧重新解码。翻页/换比例时随 source 一起销毁。
    staticLayers: /* @__PURE__ */ new Map(),
    player: dc({
      root: o,
      animation: s,
      width: (e == null ? void 0 : e.width) ?? l,
      height: (e == null ? void 0 : e.height) ?? m
    })
  };
  for (t.set(c, x); t.size > Ac; ) {
    const y = t.keys().next().value;
    (d = t.get(y)) == null || d.player.dispose(), t.delete(y);
  }
  return x;
}
function Mc(t, a, n, e, s) {
  const r = `${a}:${n}`, l = t.get(r), m = e == null ? void 0 : e.animation;
  if (!l || !m || !Array.isArray(m.steps) || l.prewarmScheduled) return;
  l.prewarmScheduled = !0;
  let c = 0;
  const i = async () => {
    var o;
    if (l.prewarmAborted || c >= m.steps.length) return;
    const f = c;
    c += 1, l.player.seekStep(f);
    try {
      await $c(l, f, m) || (o = s == null ? void 0 : s.add) == null || o.call(s, {
        code: "animation.prewarm-skipped",
        severity: "warn",
        scope: { slide: a, step: f },
        message: `第 ${f} 步静态层无法预热（目标含嵌套节点或文本范围）`
      });
    } catch {
    }
    setTimeout(i, 0);
  };
  setTimeout(i, 0);
}
async function $c(t, a, n) {
  const e = `plan:${a}:${t.key}`, s = `plate:${a}:${t.key}`;
  if (t.staticLayers.has(s)) return !0;
  let r = t.staticLayers.get(e);
  if (!r) {
    if (r = Ys(t.root, n.steps[a]), !r) return !1;
    t.staticLayers.set(e, r);
  }
  const l = [];
  for (const u of r.segments) u.dyn || l.push(...u.nodes);
  const m = `markup:${e}`;
  let c = t.staticLayers.get(m);
  c || (c = Zn(r, { nodes: l }), t.staticLayers.set(m, c));
  const i = Number(t.key.split(":")[1]) || 1, f = Math.max(1, Number(t.root.getAttribute("width")) || 1), o = Math.max(1, Number(t.root.getAttribute("height")) || 1), x = await ja(c), d = document.createElement("canvas");
  d.width = Math.round(f * i), d.height = Math.round(o * i), d.getContext("2d").drawImage(x, 0, 0, d.width, d.height), t.staticLayers.set(s, d);
  const y = Array.from(t.staticLayers.keys()).filter((u) => u.startsWith("plate:"));
  for (; y.length > Vs; ) t.staticLayers.delete(y.shift());
  return !0;
}
function kc(t) {
  var a;
  for (const n of t.values())
    n.prewarmAborted = !0, n.player.dispose(), (a = n.staticLayers) == null || a.clear();
  t.clear();
}
async function jc(t, a, n, e) {
  const s = `plan:${a}:${t.key}`, r = `plate:${a}:${t.key}`;
  let l = t.staticLayers.get(s);
  if (!l) {
    if (l = Ys(t.root, n.steps[a]), !l) return null;
    t.staticLayers.set(s, l);
  }
  const m = [];
  for (const f of l.segments)
    f.dyn && m.push(...f.nodes);
  const c = m.length ? Zn(l, { nodes: m }) : null;
  let i = t.staticLayers.get(r);
  if (!i) {
    const f = t.staticLayers.get(`markup:${s}`) || (() => {
      const p = [];
      for (const A of l.segments) A.dyn || p.push(...A.nodes);
      const w = Zn(l, { nodes: p });
      return t.staticLayers.set(`markup:${s}`, w), w;
    })(), o = Number(t.key.split(":")[1]) || 1, x = Math.max(1, Number(t.root.getAttribute("width")) || 1), d = Math.max(1, Number(t.root.getAttribute("height")) || 1), y = await ja(f, e);
    i = document.createElement("canvas"), i.width = Math.round(x * o), i.height = Math.round(d * o), i.getContext("2d").drawImage(y, 0, 0, i.width, i.height), t.staticLayers.set(r, i);
    const u = Array.from(t.staticLayers.keys()).filter((p) => p.startsWith("plate:"));
    for (; u.length > Vs; ) t.staticLayers.delete(u.shift());
  }
  return [
    { canvas: i },
    ...c ? [{ markup: c }] : []
  ];
}
function Ys(t, a) {
  const n = /* @__PURE__ */ new Set();
  for (const c of a || []) {
    if (!/^\d+$/.test(String(c.targetId || ""))) return null;
    n.add(String(c.targetId));
  }
  if (!n.size) return null;
  const e = Array.from(t.children), s = (c) => {
    var i, f;
    return ((i = c == null ? void 0 : c.getAttribute) == null ? void 0 : i.call(c, "data-source")) === "slide" && n.has(String(((f = c.getAttribute) == null ? void 0 : f.call(c, "data-spid")) || ""));
  }, r = /* @__PURE__ */ new Set();
  for (const c of e)
    s(c) && r.add(String(c.getAttribute("data-spid")));
  if (r.size !== n.size) return null;
  const l = t.querySelector("defs"), m = [];
  for (const c of e) {
    const i = s(c), f = m.at(-1);
    f && f.dyn === i ? f.nodes.push(c) : m.push({ dyn: i, nodes: [c] });
  }
  return { root: t, defs: l, segments: m };
}
function Zn(t, a) {
  const n = "http://www.w3.org/2000/svg", e = document.implementation.createDocument(n, "svg", null), s = e.documentElement, { root: r, defs: l } = t;
  for (const m of ["viewBox", "width", "height"]) {
    const c = r.getAttribute(m);
    c && s.setAttribute(m, c);
  }
  s.setAttribute("xmlns", n), l && s.appendChild(e.importNode(l, !0));
  for (const m of a.nodes) s.appendChild(e.importNode(m, !0));
  return s.outerHTML;
}
function _c(t, a) {
  var c;
  const n = new Set(a.map(String));
  if (!n.size) return null;
  const e = Array.from(t.children || []), s = e.filter((i) => i.localName === "defs"), r = [], l = /* @__PURE__ */ new Set();
  let m = [];
  for (const i of e) {
    i.localName !== "defs" && m.push(i);
    const f = ((c = i.getAttribute) == null ? void 0 : c.call(i, "data-source")) === "slide" ? String(i.getAttribute("data-spid") || "") : "";
    f && n.has(f) && (r.push({ nodes: m, mediaSpid: f }), m = [], l.add(f));
  }
  return r.push({ nodes: m, mediaSpid: null }), l.size !== n.size ? null : { root: t, defsNodes: s, segments: r };
}
function qe(t, a) {
  const n = "http://www.w3.org/2000/svg", e = document.implementation.createDocument(n, "svg", null), s = e.documentElement;
  for (const r of ["viewBox", "width", "height"]) {
    const l = t.root.getAttribute(r);
    l && s.setAttribute(r, l);
  }
  s.setAttribute("xmlns", n);
  for (const r of t.defsNodes) s.appendChild(e.importNode(r, !0));
  for (const r of a.nodes) s.appendChild(e.importNode(r, !0));
  return s.outerHTML;
}
function Cc(t, a) {
  var r;
  const n = "http://www.w3.org/2000/svg", e = document.implementation.createDocument(n, "svg", null), s = e.documentElement;
  for (const l of ["viewBox", "width", "height"]) {
    const m = t.root.getAttribute(l);
    m && s.setAttribute(l, m);
  }
  s.setAttribute("xmlns", n);
  for (const l of t.defsNodes) s.appendChild(e.importNode(l, !0));
  for (const l of a) {
    const m = e.importNode(l, !0);
    De(m);
    for (const c of ((r = m.querySelectorAll) == null ? void 0 : r.call(m, "[style]")) || []) De(c);
    s.appendChild(m);
  }
  return s.outerHTML;
}
function Ze(t, a) {
  var s, r, l;
  let n = 2166136261;
  const e = (m) => {
    for (let c = 0; c < m.length; c += 1)
      n ^= m.charCodeAt(c), n = Math.imul(n, 16777619);
  };
  for (const m of t) {
    if (e(String(((s = m.getAttribute) == null ? void 0 : s.call(m, "data-spid")) || m.localName || "?")), e("|"), a) {
      e(((r = m.getAttribute) == null ? void 0 : r.call(m, "style")) || "");
      for (const c of ((l = m.querySelectorAll) == null ? void 0 : l.call(m, "[style]")) || [])
        e(":"), e(c.getAttribute("style") || "");
    }
    e(";");
  }
  return (n >>> 0).toString(16);
}
function Sc(t) {
  const a = /* @__PURE__ */ new Map(), n = (e) => {
    for (const s of e || []) {
      if (!s || typeof s != "object") continue;
      const r = String(s.spid ?? "");
      r && Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.width) && Number.isFinite(s.height) && a.set(r, { x: s.x, y: s.y, width: s.width, height: s.height }), Array.isArray(s.elements) && n(s.elements);
    }
  };
  return n(t), a;
}
function Fc(t, a, n, e) {
  const s = t.get(a);
  if (s) return s;
  if (typeof DOMParser > "u") return null;
  const r = new DOMParser().parseFromString(n, "image/svg+xml"), l = r == null ? void 0 : r.documentElement;
  if (!l || l.localName === "parsererror" || l.localName !== "svg") return null;
  for (t.set(a, l); t.size > e; ) t.delete(t.keys().next().value);
  return l;
}
function Ec(t) {
  if (typeof Blob < "u" && t instanceof Blob) return t;
  if (t instanceof Uint8Array) return { arrayBuffer: async () => t };
  if (typeof ArrayBuffer < "u" && t instanceof ArrayBuffer) {
    const a = new Uint8Array(t);
    return { arrayBuffer: async () => a };
  }
  throw new TypeError("createPptRenderer().open 需要 Blob / File / ArrayBuffer / Uint8Array");
}
function Ga(t) {
  return (t == null ? void 0 : t.reason) instanceof Error ? t.reason : new DOMException("The operation was aborted", "AbortError");
}
const Gc = "2026-12-03T08:58:08.244Z";
export {
  xc as NAVIGATION_KEYS,
  Nn as PROTOCOL_VERSION,
  Yt as RANDOM_BAR_COUNT,
  Us as accelDecelProgress,
  fc as audioCommandsAt,
  Gc as buildTime,
  ln as clipForFilter,
  Or as configureAssets,
  lm as configureMeasureContext,
  _0 as configurePdfJs,
  zr as configureXmlParser,
  sm as configureYield,
  ns as createAssetResolver,
  uc as createKeyboardNavigation,
  tc as createMediaRuntime,
  Wc as createPptRenderer,
  dc as createSlidePlayer,
  Hc as createWorkerClient,
  zc as createWorkerHost,
  Dc as currentFrameRevision,
  Bc as defaultAssetResolver,
  Uc as describeUnsupportedEffects,
  da as effectTotalMs,
  Tc as getDefaultAssetResolver,
  Nc as getSimHeiFallbackFonts,
  Ca as hasIterate,
  Zs as isRandomBar,
  Ba as iterateIntervalMs,
  Hs as iterateUnitProgress,
  zs as maskForFilter,
  Ic as mediaCapabilities,
  oc as mediaCommandsAt,
  Sa as motionPathOf,
  yc as navigationKeyGate,
  js as parsePptx,
  Ws as pathPointAt,
  Ve as pdfJsSource,
  Ye as pdfJsWorkerSrc,
  Pr as prepareFrame,
  Bn as renderSlideSvg,
  qc as resetMeasureContext,
  Pc as resetXmlParser,
  Oc as resetYield,
  hc as resolveNavigationKey,
  Ea as sampleSlideAnimation,
  Zc as setProgressHandler,
  cn as stepTimeline
};
