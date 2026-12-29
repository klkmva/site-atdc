@blaze

@props([
'bull_id' => 0,
])

@use('App\Models\Bulletin')

@php
$rules = $bull_id != 0 ? Bulletin::find($bull_id)->rules : null;
@endphp

<style>
    :root {
        @if ($bull_id ==0)
        --page-margin: 0;
        --edito-content-fsize: 16px;
        --edito-title-fsize: 18px;
        --edito-content-botmargin: 0.4cm;
        --article-img-isize: 150px;
        --article-date-fsize: 1.4rem;
        --article-place-fsize: 1.2rem;
        --article-title-fsize: 23px;
        --article-subtitle-fsize: 20px;
        --article-info-fsize: 13px;
        --article-info-lheight: 16px;
        --article-info-botmargin: 5px;
        --article-margin: 0.4cm;
        --speaker-name-fsize: 30px;
        --speaker-info-fsize: 12px;
        --speaker-info-lheight: 15px;
        @else
        @foreach ($rules as $key => $value)
        {{ $key . ': ' . $value }};
        @endforeach
        @endif
    }
</style>
