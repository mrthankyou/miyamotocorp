// Code blocks: syntax colors, and long lines that wrap with an indent and never scroll.
// The language comes from the class: <pre><code class="language-rust">. No class means no colors.
// The colors are at the top of style.css. To add a language, add a line to LANGS.
(function () {
  const set = s => new Set(s.split(' '));
  const slash = /\/\/[^\n]*|\/\*[\s\S]*?\*\//y, hash = /#[^\n]*/y;
  const dq = /"(?:\\[\s\S]|[^"\\\n])*"/y, both = /"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/y;
  const number = /(?:0x[\da-f_]+|0b[01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:e[+-]?\d+)?)(?:[ui](?:8|16|32|64|128|size)|f32|f64|field|group|scalar|u|l)*(?!\w)/iy;
  const word = /[A-Za-z_$@%][\w$]*/y;

  // note: comments, text: strings, words: keywords, types: type names, caps: a name with a capital letter is a type,
  // spaced: a comment starts only after a space
  const rust = {
    note: slash, text: /b?r(#*)"[\s\S]*?"\1|b?"(?:\\[\s\S]|[^"\\])*"|b?'(?:\\[^\n]{1,8}?|[^'\\\n])'/y, caps: true,
    words: set('as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type union unsafe use where while'),
    types: set('bool char str u8 u16 u32 u64 u128 usize i8 i16 i32 i64 i128 isize f32 f64')
  };
  const leo = {
    note: slash, text: dq, caps: true,
    words: set('as assert assert_eq assert_neq async block console const constant constructor else false final fn for function if import in inline interface let mapping network none private program public record return script self storage struct test then transition true view @admin @checksum @custom @noupgrade @test'),
    types: set('address bool field group scalar signature string u8 u16 u32 u64 u128 i8 i16 i32 i64 i128 Future')
  };
  const python = {
    note: hash, text: /[rbf]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*')/iy, caps: true,
    words: set('False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return self try while with yield'),
    types: set('bool bytes dict float int list object set str tuple')
  };
  const vyper = {
    note: hash, text: python.text, caps: true,
    words: set('False True and assert break constant continue def elif else enum event exports extcall flag for from if immutable implements import in indexed initializes interface is log not or pass raise return self staticcall struct uses @deploy @external @internal @nonreentrant @payable @pure @raw_return @view'),
    types: set('address bool bytes4 bytes20 bytes32 decimal int128 int256 uint8 uint16 uint32 uint64 uint96 uint128 uint160 uint256')
  };
  const solidity = {
    note: slash, text: both, caps: true,
    words: set('abstract anonymous as assembly break calldata case catch constant constructor continue contract default delete do else emit enum error event external fallback false final for from function if immutable import indexed interface internal is leave let library memory modifier new override payable pragma private public pure receive return returns revert storage struct super switch this throw transient true try type unchecked using view virtual while'),
    types: /^(?:address|bool|string|var|mapping|bytes\d*|u?int\d*)$/
  };
  const c = {
    note: slash, text: both,
    words: set('#define #elif #else #endif #if #ifdef #ifndef #include #pragma #undef auto break case catch class const constexpr continue default delete do else enum extern false for goto if inline namespace new nullptr operator private protected public register restrict return sizeof static struct switch template this throw true try typedef typename union using virtual volatile while NULL'),
    types: /^(?:bool|char|double|float|int|long|short|signed|unsigned|void|\w+_t)$/, word: /#?[A-Za-z_]\w*/y
  };
  const go = {
    note: slash, text: /`[^`]*`|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[^\n]{1,8}?|[^'\\\n])'/y,
    words: set('break case chan const continue default defer else fallthrough false for func go goto if import interface iota map nil package range return select struct switch true type var'),
    types: /^(?:any|bool|byte|error|rune|string|uintptr|u?int(?:8|16|32|64)?|float(?:32|64)|complex(?:64|128))$/
  };
  const js = {
    note: slash, text: /`(?:\\[\s\S]|[^`\\])*`|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/y, caps: true,
    words: set('as async await break case catch class const continue default delete do else enum export extends false finally for from function if implements import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield'),
    types: set('any boolean never number string unknown')
  };
  const llvm = {
    note: /;[^\n]*/y, text: dq, word: /[%@!]?[A-Za-z_$.][\w$.]*|[%@!]\d+/y,
    words: set('add align alloca and ashr attributes br call constant declare define eq exact extractvalue false fcmp fence freeze getelementptr global icmp inbounds inttoptr invoke label load lshr mul ne noalias noundef nsw null nuw or phi poison ptrtoint resume ret sdiv select sext sge sgt shl sle slt srem store sub switch tail target to true trunc udiv uge ugt ule ult undef unreachable urem volatile xor zext'),
    types: /^(?:i\d+|ptr|void|float|double|half|metadata|x)$/
  };
  const bash = {
    note: hash, spaced: true, text: /"(?:\\[\s\S]|[^"\\])*"|'[^']*'/y, word: /\$\{[^}\n]*\}|\$?[A-Za-z_][\w-]*|--?[A-Za-z][\w-]*/y,
    words: set('case do done elif else esac export fi for function if in local return set then until while'), types: /^\$/
  };
  const docker = { ...bash, words: set('ADD ARG AS CMD COPY ENTRYPOINT ENV EXPOSE FROM HEALTHCHECK LABEL RUN SHELL STOPSIGNAL USER VOLUME WORKDIR') };
  const yaml = { note: hash, spaced: true, text: both, word: /[A-Za-z_][\w./-]*(?=:(?:\s|$))|[A-Za-z_][\w./-]*/y, key: /^:(?:\s|$)/, words: set('false null true') };
  const json = { note: slash, text: /"(?:\\[\s\S]|[^"\\\n])*"(?!\s*:)/y, word: /"(?:\\[\s\S]|[^"\\\n])*"|[a-z]+/y, key: /^\s*:/, words: set('false null true') };
  const LANGS = { rust, leo, python, vyper, solidity, yul: solidity, c, cpp: c, go, js, ts: js, llvm, bash, docker, yaml, json };

  // Cuts the code into [color, text] parts. A part with no color has ''.
  function parts(src, lang) {
    const out = []; let plain = '', i = 0;
    const take = re => { re.lastIndex = i; const m = re.exec(src); return m && m[0]; };
    const has = (list, w) => !!list && (list.test ? list.test(w) : list.has(w));
    while (i < src.length) {
      let color = '', s;
      if ((!lang.spaced || !i || /[\s;]/.test(src[i - 1])) && (s = take(lang.note))) color = 'c-note';
      else if ((s = take(lang.text))) color = 'c-text';
      else if ((s = take(number))) color = 'c-text';
      else if ((s = take(lang.word || word))) {
        if (has(lang.words, s) || (lang.key && lang.key.test(src.slice(i + s.length)))) color = 'c-word';
        else if (has(lang.types, s) || (lang.caps && /^_*[A-Z]/.test(s))) color = 'c-type';
      } else s = src[i];
      if (color) { if (plain) out.push(['', plain]); plain = ''; out.push([color, s]); } else plain += s;
      i += s.length;
    }
    if (plain) out.push(['', plain]);
    return out;
  }

  document.querySelectorAll('pre code').forEach(code => {
    if (code.children.length) return;
    const lang = LANGS[(code.className.match(/language-(\w+)/) || [])[1]];
    const wrap = code.parentNode.classList.contains('wrap');
    if (wrap && !lang) return;
    const src = code.textContent.replace(/\n$/, '');
    code.textContent = '';
    // One block for each line of code
    let line;
    const newLine = () => { line = document.createElement('span'); line.className = 'ln'; code.append(line); };
    newLine();
    for (const [color, text] of lang ? parts(src, lang) : [['', src]]) {
      text.split('\n').forEach((s, n) => {
        if (n) { line.append('\n'); newLine(); }
        if (!s) return;
        if (!color) { line.append(s); return; }
        const el = document.createElement('span'); el.className = color; el.textContent = s; line.append(el);
      });
    }
    code.querySelectorAll('.ln').forEach(l => l.style.setProperty('--in', l.textContent.match(/^ */)[0].length));
  });
})();
