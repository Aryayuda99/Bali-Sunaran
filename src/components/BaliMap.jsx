const REGIONS = [
  {
    id: "tabanan",
    name: "Tabanan",
    path: "M 404 329 L 400 330 L 394 342 L 390 343 L 390 339 L 388 339 L 382 331 L 381 324 L 379 324 L 377 321 L 374 321 L 374 318 L 371 317 L 370 313 L 367 313 L 367 310 L 364 310 L 359 304 L 356 304 L 351 299 L 351 297 L 348 297 L 345 293 L 339 291 L 338 288 L 335 288 L 335 286 L 332 285 L 331 280 L 327 279 L 326 276 L 322 272 L 319 272 L 318 268 L 316 268 L 315 266 L 308 265 L 301 258 L 301 255 L 299 255 L 299 253 L 293 251 L 291 248 L 285 247 L 291 226 L 291 212 L 296 205 L 296 199 L 291 195 L 292 184 L 295 182 L 301 182 L 303 180 L 305 171 L 307 169 L 309 154 L 317 151 L 320 148 L 326 148 L 332 153 L 339 154 L 353 152 L 366 157 L 380 157 L 393 154 L 402 149 L 407 130 L 409 130 L 410 128 L 426 127 L 432 117 L 437 114 L 443 114 L 446 118 L 443 137 L 449 143 L 456 158 L 456 169 L 449 179 L 450 190 L 454 198 L 456 212 L 455 241 L 451 246 L 449 258 L 445 258 L 445 235 L 441 230 L 436 236 L 434 240 L 437 247 L 436 264 L 424 297 L 421 310 L 421 321 L 419 321 L 412 329 Z",
  },
  {
    id: "badung",
    name: "Badung",
    path: "M 427 379 L 424 372 L 421 370 L 420 365 L 410 355 L 408 355 L 407 352 L 404 352 L 402 349 L 399 349 L 399 347 L 392 345 L 392 342 L 395 340 L 395 337 L 399 330 L 411 329 L 421 319 L 423 299 L 426 295 L 427 286 L 436 264 L 437 248 L 435 246 L 434 239 L 437 233 L 439 233 L 439 231 L 444 231 L 444 235 L 446 237 L 446 260 L 449 257 L 451 245 L 455 241 L 455 205 L 454 199 L 451 195 L 449 178 L 456 167 L 456 163 L 454 153 L 443 137 L 446 123 L 444 114 L 466 114 L 477 122 L 477 137 L 475 146 L 476 158 L 473 160 L 475 169 L 470 177 L 468 190 L 466 191 L 465 196 L 462 199 L 465 219 L 466 235 L 468 236 L 468 239 L 474 249 L 473 266 L 465 273 L 465 281 L 474 299 L 476 300 L 476 318 L 474 321 L 470 321 L 468 317 L 465 317 L 449 323 L 438 330 L 438 349 L 436 353 L 435 373 L 441 380 L 442 391 L 447 394 L 447 397 L 439 404 L 438 414 L 443 415 L 446 425 L 449 425 L 455 429 L 459 429 L 459 427 L 457 427 L 457 421 L 458 419 L 461 419 L 461 421 L 463 421 L 463 428 L 465 428 L 467 434 L 469 435 L 469 438 L 466 438 L 460 454 L 453 455 L 453 457 L 450 458 L 445 458 L 444 460 L 441 460 L 437 463 L 412 463 L 411 461 L 398 461 L 384 455 L 384 446 L 386 446 L 386 443 L 396 442 L 401 438 L 405 430 L 414 428 L 416 424 L 428 426 L 428 423 L 431 421 L 433 417 L 432 413 L 426 408 L 426 398 L 431 393 L 431 385 L 429 385 Z",
  },
  {
    id: "denpasar",
    name: "Denpasar",
    path: "M 484 382 L 479 383 L 478 385 L 473 385 L 469 388 L 465 388 L 463 390 L 463 393 L 451 394 L 449 396 L 446 396 L 442 392 L 442 382 L 438 379 L 438 377 L 436 377 L 436 358 L 437 349 L 439 347 L 439 328 L 456 320 L 464 317 L 469 317 L 473 325 L 476 327 L 478 333 L 481 335 L 482 339 L 494 346 L 494 349 L 489 352 L 485 352 L 485 357 L 483 358 L 483 362 L 485 363 Z",
  },
  {
    id: "gianyar",
    name: "Gianyar",
    path: "M 522 265 L 526 279 L 537 278 L 537 281 L 545 298 L 545 305 L 548 305 L 548 308 L 541 308 L 541 310 L 537 310 L 529 319 L 521 322 L 518 329 L 513 330 L 513 332 L 508 332 L 505 340 L 501 341 L 497 345 L 497 348 L 493 348 L 492 345 L 484 342 L 473 325 L 473 320 L 476 317 L 476 302 L 471 295 L 471 292 L 468 289 L 465 281 L 465 273 L 469 269 L 473 265 L 474 251 L 466 235 L 466 220 L 463 211 L 462 198 L 467 191 L 471 174 L 476 167 L 473 164 L 473 159 L 476 156 L 482 157 L 488 163 L 493 158 L 498 157 L 499 159 L 502 159 L 507 168 L 522 167 L 523 169 L 520 177 L 520 190 L 525 191 L 526 196 L 524 199 L 521 219 L 518 227 Z",
  },
  {
    id: "klungkung",
    name: "Klungkung",
    path: "M 548 246 L 560 241 L 564 242 L 564 245 L 561 248 L 557 249 L 557 258 L 563 255 L 569 256 L 570 267 L 568 270 L 564 271 L 565 277 L 567 279 L 580 276 L 590 268 L 602 270 L 603 273 L 605 273 L 605 276 L 606 288 L 608 290 L 608 293 L 598 294 L 596 298 L 593 299 L 589 304 L 574 305 L 573 307 L 546 307 L 542 291 L 535 278 L 535 272 L 537 263 L 546 254 L 546 247 Z",
  },
  {
    id: "karangasem",
    name: "Karangasem",
    path: "M 739 212 L 736 214 L 736 217 L 733 218 L 733 222 L 730 223 L 730 225 L 726 227 L 721 233 L 715 233 L 713 235 L 713 238 L 699 243 L 697 250 L 688 257 L 685 268 L 680 268 L 679 271 L 675 271 L 672 274 L 665 274 L 661 271 L 655 270 L 654 268 L 646 269 L 644 266 L 638 266 L 637 268 L 632 269 L 627 273 L 628 283 L 626 285 L 626 290 L 623 290 L 620 293 L 607 293 L 606 276 L 604 275 L 604 273 L 602 273 L 601 270 L 591 268 L 581 276 L 577 276 L 572 279 L 566 279 L 564 276 L 564 271 L 570 267 L 570 259 L 569 257 L 567 257 L 567 255 L 564 255 L 563 257 L 557 257 L 557 249 L 564 244 L 567 233 L 570 230 L 571 215 L 573 211 L 569 204 L 567 195 L 565 193 L 565 188 L 563 186 L 567 167 L 568 151 L 575 145 L 580 135 L 583 133 L 585 127 L 587 127 L 587 125 L 593 120 L 590 114 L 589 96 L 594 86 L 591 84 L 591 80 L 594 78 L 594 76 L 597 76 L 597 78 L 601 79 L 602 81 L 608 81 L 613 87 L 619 87 L 620 89 L 625 90 L 627 92 L 627 96 L 637 100 L 637 102 L 641 104 L 644 104 L 644 106 L 646 106 L 647 108 L 651 108 L 657 111 L 662 119 L 666 121 L 667 124 L 671 125 L 671 128 L 675 132 L 675 137 L 681 139 L 683 144 L 688 148 L 688 150 L 691 151 L 696 164 L 700 165 L 704 170 L 713 170 L 714 172 L 718 172 L 719 174 L 724 175 L 732 182 L 736 182 L 736 188 L 743 194 L 743 206 L 741 207 L 741 210 Z",
  },
];

const MARKERS = [
  {
    id: "tabanan",
    label: "Tabanan",
    dotX: 50.3,
    dotY: 47.0,
    pillX: 50.3,
    pillY: 36.5,
  },
  {
    id: "badung",
    label: "Badung",
    dotX: 57.6,
    dotY: 69.0,
    pillX: 46.5,
    pillY: 71.0,
  },
  {
    id: "denpasar",
    label: "Denpasar",
    dotX: 61.3,
    dotY: 75.4,
    pillX: 61.3,
    pillY: 86.5,
  },
  {
    id: "gianyar",
    label: "Gianyar",
    dotX: 66.3,
    dotY: 53.2,
    pillX: 66.3,
    pillY: 42.5,
  },
  {
    id: "klungkung",
    label: "Klungkung",
    dotX: 75.5,
    dotY: 59.5,
    pillX: 75.5,
    pillY: 70.5,
  },
  {
    id: "karangasem",
    label: "Karangasem",
    dotX: 84.9,
    dotY: 40.7,
    pillX: 84.9,
    pillY: 51.5,
  },
];

function BaliMap({ selectedArea, onSelectArea }) {
  return (
    <div className="bali-map-wrapper">
      <svg width="0" height="0" className="bali-map-filters" aria-hidden="true">
        <defs>
          <filter id="bali-blue-tint" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR
                type="table"
                tableValues="0.14 0.18 0.23 0.28 0.35 0.43 0.52 0.62 0.73 0.85 1.00"
              />
              <feFuncG
                type="table"
                tableValues="0.20 0.25 0.31 0.37 0.45 0.54 0.63 0.72 0.82 0.91 1.00"
              />
              <feFuncB
                type="table"
                tableValues="0.45 0.51 0.57 0.63 0.70 0.77 0.83 0.89 0.95 0.98 1.00"
              />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="bali-map-stage">
        <img
          src="/Peta-Bali.jpg"
          alt="Peta area layanan Bali Sunaran di Pulau Bali"
          className="bali-map-image"
          width={750}
          height={472}
          decoding="async"
        />

        <svg
          viewBox="0 0 750 472"
          preserveAspectRatio="none"
          className="bali-map-regions"
          role="group"
          aria-label="Pilih wilayah di peta Bali"
        >
          {REGIONS.map((region) => {
            const isSelected = region.id === selectedArea;
            return (
              <path
                key={region.id}
                d={region.path}
                className={`map-region-fill ${
                  isSelected ? "is-active" : "is-available"
                } ${region.id === "denpasar" && !isSelected ? "is-denpasar-reset" : ""}`}
                onClick={() => onSelectArea(region.id)}
              >
                <title>{region.name}</title>
              </path>
            );
          })}
        </svg>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="bali-map-lines"
          aria-hidden="true"
        >
          {MARKERS.map((marker) => {
            const isSelected = marker.id === selectedArea;
            return (
              <line
                key={marker.id}
                x1={marker.dotX}
                y1={marker.dotY}
                x2={marker.pillX}
                y2={marker.pillY}
                className={`map-connector ${isSelected ? "is-active" : ""}`}
              />
            );
          })}
        </svg>

        {MARKERS.map((marker) => {
          const isSelected = marker.id === selectedArea;

          return (
            <div key={marker.id} className="map-marker-layer">
              <span
                className={`map-dot ${isSelected ? "is-active" : ""}`}
                style={{ left: `${marker.dotX}%`, top: `${marker.dotY}%` }}
                aria-hidden="true"
              />

              <button
                type="button"
                className={`map-pin-btn ${isSelected ? "is-active" : ""}`}
                style={{ left: `${marker.pillX}%`, top: `${marker.pillY}%` }}
                onClick={() => onSelectArea(marker.id)}
                aria-pressed={isSelected}
                aria-label={`Pilih area ${marker.label}`}
              >
                {marker.label}
              </button>
            </div>
          );
        })}
      </div>

      <div className="map-legend">
        <span className="legend-item">
          <span className="legend-dot legend-dot--active" />
          Area Terpilih
        </span>
        <span className="legend-item">
          <span className="legend-dot legend-dot--available" />
          Area Tersedia (Klik wilayah atau pin)
        </span>
      </div>
    </div>
  );
}

export default BaliMap;
